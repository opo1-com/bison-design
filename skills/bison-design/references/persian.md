# Persian and bilingual work

Default to natural, composed Persian for بایسون. Apply the [writing principles](voice.md) naturally. Translate meaning and tone from the current brief. Do not copy broken PDF text or import the partner brand's register.

| Reader sees | English | فارسی |
|---|---|---|
| Question | What changed the price range? | چه چیزی دامنه‌ی قیمت را تغییر داد؟ |
| Control | Compare periods | مقایسه‌ی بازه‌ها |
| Observation | The high was 118 in all three periods. | بالاترین قیمت در هر سه بازه ۱۱۸ بود. |
| Qualification | Fictional data for practice | داده‌های فرضی برای تمرین |
| Missing value | No data for this period | برای این بازه داده‌ای در دسترس نیست. |

Keep Persian ی and ک, نیم‌فاصله where needed and local punctuation. Select Persian digits for running Persian prose where appropriate. Preserve exact identifiers, account codes, quotes and approved notation. Keep signs, decimal separators, currencies and dates with their values. State the calendar and timezone for time-sensitive tasks when ambiguity matters.

Use a shaping-capable engine with a licensed copy of Peyda. Use clean logical text order. For example:

```html
<section class="bison-paired" lang="fa" dir="rtl">
  <h2 class="bison-heading">مقایسه‌ی بازه‌ها</h2>
  <p class="bison-copy">نمونه‌ی فرضی برای <bdi dir="ltr">USD/EUR</bdi></p>
</section>
```

On a Persian page set both attributes on the root. Set them per block on a bilingual page. Isolate mixed codes with bdi and set the direction for an entire equation. Keep logo orientation and chronological meaning. Align Persian to the right. Set paired Peyda 5–8% smaller and inspect the visual height. For solo Persian select a readable size independently. Never apply Latin tracking to connected letters.

No complete Peyda font was supplied. For proofs identify the rendered fallback. Before exact delivery, check licensed files, real weights, joins, vertical clipping, RTL focus order, narrow labels, date and number fidelity, extraction and review by a fluent reader.
