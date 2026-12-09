import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRecipe, recipes } from "../../data/recipes";

type PageProps = {
    params: Promise<{ id: string }>;
};

export function generateStaticParams() {
    return recipes.map((recipe) => ({
        id: recipe.id,
    }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { id } = await params;
    const recipe = getRecipe(id);

    if (!recipe) {
        return {
            title: "Recipe Not Found",
            description: "This recipe could not be found in the NextBites collection.",
        };
    }

    return {
        title: recipe.title,
        description: recipe.description,
    };
}

export default async function RecipeDetailPage({ params }: PageProps) {
    const { id } = await params;
    const recipe = getRecipe(id);

    if (!recipe) {
        notFound();
    }

    return (
        <main style={{ maxWidth: "760px", margin: "0 auto", padding: "3rem 1.5rem" }}>
            <Link
                href="/"
                style={{
                    display: "inline-block",
                    marginBottom: "1.5rem",
                    color: "#ea580c",
                    textDecoration: "none",
                    fontWeight: 600,
                }}
            >
                &larr; Back to all recipes
            </Link>

            <article
                style={{
                    background: "#ffffff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "12px",
                    padding: "2rem",
                }}
            >
                <h1 style={{ fontSize: "2.25rem", marginBottom: "0.75rem" }}>
                    {recipe.title}
                </h1>
                <p style={{ color: "#475569", fontSize: "1.05rem", marginBottom: "1.5rem" }}>
                    {recipe.description}
                </p>

                {recipe.ingredients.length > 0 && (
                    <section style={{ marginBottom: "1.5rem" }}>
                        <h2 style={{ fontSize: "1.35rem", marginBottom: "0.75rem" }}>
                            Ingredients
                        </h2>
                        <ul style={{ paddingLeft: "1.25rem", lineHeight: 1.8 }}>
                            {recipe.ingredients.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                    </section>
                )}

                {recipe.steps.length > 0 && (
                    <section>
                        <h2 style={{ fontSize: "1.35rem", marginBottom: "0.75rem" }}>
                            Instructions
                        </h2>
                        <ol style={{ paddingLeft: "1.25rem", lineHeight: 1.8 }}>
                            {recipe.steps.map((step, index) => (
                                <li key={index}>{step}</li>
                            ))}
                        </ol>
                    </section>
                )}
            </article>
        </main>
    );
}
