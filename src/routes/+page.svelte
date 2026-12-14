<script>
let { data } = $props();
</script>

<h1 class="text-4xl">Gym Theraproducts</h1>

<p>I sell products for the gym and to ease the mind.</p>

<pre>{JSON.stringify(data.products, null, 2)}</pre>