<script>
let { data } = $props();
</script>

<h1> Product Browse </h1>
<p>Products coming soon.</p>

<p>We have {data.products.length} products.</p>

<pre>{JSON.stringify(data.products, null, 2)}</pre>


<p> {data.products[0].name}:
    ${data.products[0].price}
</p>