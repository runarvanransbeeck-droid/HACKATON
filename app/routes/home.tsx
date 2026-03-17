import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export async function clientLoader() {
  const answer = await fetch("https://www.themealdb.com/api/json/v1/1/filter.php?a=Canadian")
  const meals = await answer.json()
  return(meals)
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const {meals} = loaderData

  return (
    <>
      <ul>
        {meals.map((meal)=>(
          <li>{meal}</li>
        ))}
      </ul>
      <Welcome />
    </>
);
}
