<script>
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';

	let { children } = $props();
</script>
<nav>
	<a href="/" class="p-10">Home</a>
	<a href="/browse">Browse</a>
	<a href="/contact">Contact</a>
	<img alt="png" src="/logo.png"> 

</nav>
{@render children()}
