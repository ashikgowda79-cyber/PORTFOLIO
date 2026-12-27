import "@fontsource-variable/manrope";
import "./style.css";
const title = "Ashik S P | Software Developer",
  description =
    "Explore Ashik S P’s work in full stack development, machine learning and data science, from accessible interfaces to AI-assisted hardware design.";
export const metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
