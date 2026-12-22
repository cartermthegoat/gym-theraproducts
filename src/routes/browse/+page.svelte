<script>
let { data } = $props();
import ProductCard from '#lib/ProductCard.svelte';
</script>
 <form method="GET" class="flex flex-wrap gap-2">
    <label>
        Search
        <input name="q" value={data.q} class="input" />
    </label>
    <button class="btn btn-primary">Search</button>



</form>
<h1> Product Browse </h1>
<p>Products coming soon.</p>

<p>We have {data.products.length} products.</p>


{#if data.products.length === 0}
<p> No products found!</p>
{:else}
<div class="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
{#each data.products as product}
    <ProductCard product={product} />
    {/each}
</div>

{/if}
