<script lang="ts">
    import ArticleIcon from '$lib/icons/tabler_article_icon.svelte'
    let { href, text } = $props();

    // let link_url="https://forecast.weather.gov/product.php?site=CRH&product=ZFP&issuedby=APX";
    // let link_text="NWS Eastern Upper/Northern Lower Peninsula Regional Forecast"
</script>

<!-- <ArticleIcon /> -->
<li class="flex items-start gap-1.5" >
    <ArticleIcon />
    <a  target="_blank" 
        class="underline hover:text-msu-green " 
        href="{href}"
        >
        {text}
    </a> 
    &nbsp; <span class="text-emerald-600">&rarr;</span>
</li>

<!-- btn my-2 bg-msu-green text-white hover:bg-msu-green hover:text-emerald-200 -->

<style>
    li a { 
        display: inline-block;
        }
</style>