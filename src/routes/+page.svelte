<script>
let { data } = $props();

import ProductCard from '#lib/ProductCard.svelte';
</script>

<h1 class="text-4xl">Gym Theraproducts</h1>

<p>I sell products for the gym and to ease the mind.</p>


<div class="grid gap-4">
{#each data.products as product}
    <ProductCard product={product} />
    {/each}
</div>



