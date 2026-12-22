"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { Button, ButtonLink } from "@/components/button";
import { OrderLines } from "@/components/checkout/order-lines";
import {
  exampleDetails,
  fields,
  orderNumber,
  validate,
  type CheckoutDetails,
  type CheckoutErrors,
} from "@/lib/checkout";
import { deliveryMethods, deliveryPrice, formatPrice, subtotal, type DeliveryMethod } from "@/lib/pricing";
import { useBag } from "@/store/bag";
import { useUi } from "@/store/ui";

const empty = Object.fromEntries(fields.map(({ name }) => [name, ""])) as CheckoutDetails;

export function CheckoutView() {
  const router = useRouter();
  const { lines, clear } = useBag();
  const placeOrder = useUi((state) => state.placeOrder);
  const form = useRef<HTMLFormElement>(null);
  const [details, setDetails] = useState(empty);
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [method, setMethod] = useState<DeliveryMethod>("standard");
  const [isPlacing, setIsPlacing] = useState(false);

  const items = subtotal(lines);
  const delivery = deliveryPrice(items, method);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = validate(details);
    setErrors(found);
    const first = fields.find(({ name }) => found[name]);
    if (first) {
      form.current?.querySelector<HTMLInputElement>(`[name="${first.name}"]`)?.focus();
      return;
    }
    setIsPlacing(true);
    placeOrder({
      number: orderNumber(),
      firstName: details.firstName.trim(),
      lines,
      total: items + delivery,
      delivery: deliveryMethods.find(({ value }) => value === method)!.detail,
    });
    router.push("/order/");
    clear();
  };

  if (lines.length === 0 && !isPlacing) {
    return (
      <div className="gutter space-y-6 pt-14 pb-24">
        <h1 className="cut cut-loose text-[clamp(2.25rem,6vw,5rem)]">Your bag is empty</h1>
        <p className="text-lg">Add something to it first, then come back here.</p>
        <ButtonLink href="/shop/">Shop everything</ButtonLink>
      </div>
    );
  }

  return (
    <div className="gutter pt-8 pb-24 lg:pt-14">
      <h1 className="cut text-[clamp(2.75rem,8vw,7rem)] leading-[0.85]">Checkout</h1>
      <form ref={form} noValidate onSubmit={submit} className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div className="space-y-12">
          <div className="flex flex-wrap items-center justify-between gap-4 bg-chalk p-5">
            <p className="max-w-md">
              This checkout is a demo. Nothing is sent or charged, so please don’t type real details.
            </p>
            <Button
              onClick={() => {
                setDetails(exampleDetails);
                setErrors({});
              }}
            >
              Fill in an example
            </Button>
          </div>

          <fieldset>
            <legend className="cut mb-5 text-2xl">Where should it go?</legend>
            <div className="grid gap-x-3 gap-y-5 sm:grid-cols-2">
              {fields.map(({ name, label, type, autoComplete, ...rest }) => (
                <div key={name} className={"wide" in rest ? "sm:col-span-2" : ""}>
                  <label htmlFor={name} className="mb-1.5 block font-semibold">
                    {label}
                  </label>
                  <input
                    id={name}
                    name={name}
                    type={type}
                    autoComplete={autoComplete}
                    value={details[name]}
                    aria-invalid={Boolean(errors[name])}
                    aria-describedby={errors[name] ? `${name}-error` : undefined}
                    onChange={(event) => {
                      setDetails({ ...details, [name]: event.target.value });
                      setErrors({ ...errors, [name]: undefined });
                    }}
                    className="h-13 w-full border-2 border-white bg-white px-4 text-lg transition-colors outline-none focus:border-oxblood aria-invalid:border-oxblood"
                  />
                  {errors[name] && (
                    <p id={`${name}-error`} className="mt-1.5 font-medium">
                      {errors[name]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="cut mb-5 text-2xl">How fast?</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {deliveryMethods.map(({ value, label, detail }) => {
                const price = deliveryPrice(items, value);
                return (
                  <label
                    key={value}
                    className="relative flex justify-between bg-white p-5 transition-colors duration-300 hover:not-has-checked:bg-chalk has-checked:bg-oxblood has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-oxblood"
                  >
                    <input
                      type="radio"
                      name="delivery"
                      value={value}
                      checked={method === value}
                      onChange={() => setMethod(value)}
                      className="absolute inset-0 appearance-none outline-none"
                    />
                    <span>
                      <span className="block font-semibold">{label}</span>
                      {detail}
                    </span>
                    <span className="font-semibold tabular-nums">{price === 0 ? "Free" : formatPrice(price)}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        </div>

        <aside aria-label="Order summary" className="bg-white p-5 lg:sticky lg:top-20 lg:self-start lg:p-7">
          <h2 className="cut mb-5 text-2xl">Your order</h2>
          <OrderLines lines={lines} />
          <dl className="mt-6 space-y-2 border-t border-oxblood/20 pt-5 tabular-nums">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd>{formatPrice(items)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Delivery</dt>
              <dd>{delivery === 0 ? "Free" : formatPrice(delivery)}</dd>
            </div>
            <div className="flex justify-between pt-2 text-xl font-semibold">
              <dt>Total</dt>
              <dd>{formatPrice(items + delivery)}</dd>
            </div>
          </dl>
          <Button type="submit" disabled={isPlacing} className="mt-6 h-14 w-full text-lg">
            Place demo order
          </Button>
        </aside>
      </form>
    </div>
  );
}
