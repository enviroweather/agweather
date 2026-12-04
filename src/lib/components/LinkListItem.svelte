<script lang="ts">
    import ArticleIcon from '$lib/icons/tabler_article_icon.svelte'
    let { href, text } = $props();
</script>

<li class="flex items-start gap-1.5" >
    <ArticleIcon />
    <a
        target="_blank"        
        class="underline hover:text-msu-green"
        {href}
    >
        {text}
    </a>
    &nbsp; <span class="text-emerald-950" aria-hidden="true">&rarr;</span>
</li>