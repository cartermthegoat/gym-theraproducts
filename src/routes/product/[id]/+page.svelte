<script>
 let { data } = $props();
</script>

{#if data.product.image}
        <img src={data.product.image}
             alt={data.product.name}
             class="h-48 w-100 object-cover" />
        {:else}
        <div class="h-48 w-full bg-base-300 grid place-items-center">
            No photo yet
        </div>
        {/if}

<h1>{data.product.name}</h1>
<h1>{data.product.name}</h1>
<p>{data.product.description}</p>
<p>${data.product.price}</p>
<button class="btn btn-primary" disabled>
    Add To Cart
</button>