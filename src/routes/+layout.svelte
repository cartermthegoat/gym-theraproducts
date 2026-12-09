<script>
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';

	let { children } = $props();
</script>
<nav>
	<a href="/">Home</a>
	<a href="/browse">Browse</a>
	<a href="/contact">Contact</a>
</nav>
{@render children()}
