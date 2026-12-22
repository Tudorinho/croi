export const fields = [
  { name: "email", label: "Email", type: "email", autoComplete: "email", wide: true },
  { name: "firstName", label: "First name", type: "text", autoComplete: "given-name" },
  { name: "lastName", label: "Last name", type: "text", autoComplete: "family-name" },
  { name: "address", label: "Street and number", type: "text", autoComplete: "street-address", wide: true },
  { name: "city", label: "City", type: "text", autoComplete: "address-level2" },
  { name: "postcode", label: "Postcode", type: "text", autoComplete: "postal-code" },
] as const;

export type FieldName = (typeof fields)[number]["name"];
export type CheckoutDetails = Record<FieldName, string>;
export type CheckoutErrors = Partial<Record<FieldName, string>>;

/** Example details, so nobody has to type their own into a demo. */
export const exampleDetails: CheckoutDetails = {
  email: "ana@example.com",
  firstName: "Ana",
  lastName: "Example",
  address: "1 Example Street",
  city: "Bucharest",
  postcode: "010101",
};

export function validate(details: CheckoutDetails): CheckoutErrors {
  const errors: CheckoutErrors = {};
  for (const { name, label } of fields) {
    if (!details[name].trim()) errors[name] = `Enter your ${label.toLowerCase()}.`;
  }
  if (!errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim())) {
    errors.email = "Enter an email like name@example.com.";
  }
  return errors;
}

export function orderNumber(random: () => number = Math.random): string {
  return `DEMO-${Math.floor(random() * 9000 + 1000)}`;
}
