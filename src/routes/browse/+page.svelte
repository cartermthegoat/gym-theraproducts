<script>
let { data } = $props();
</script>

<h1> Product Browse </h1>
<p>Products coming soon.</p>

<p>We have {data.products.length} products.</p>


{#if data.products.length === 0}
<p> No products here! Check back later</p>
{:else}
<ul>
{#each data.products as product}
    <li>{product.name}: ${product.price}
    </li>
{#if product.image}
    <img src={product.image} alt={product.name} class="w-32" />
    {:else}
    <div class="w-32 h-32 bg-base-300 grid place-items-center">No image yet</div>
    {/if}
    {/each}
</ul>

{/if}