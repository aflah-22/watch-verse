import type { Metadata } from "next";
import ClientCartPage from "../components/ClientCartPage";

export const metadata: Metadata = {
  title: "WatchVerse | Cart",
};

export default function CartPage() {
  return <ClientCartPage />;
}