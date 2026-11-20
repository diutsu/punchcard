# Writing style guide

How to write any doc, report, essay, paper or review so that readers absorb the point rather than read past it. The rules come from the author's review feedback and apply to everything written with this plugin. `SKILL.md` is the short card; `llm-tells.md` catalogues the LLM tells.

## Reader

Decide who reads the doc before the first line: why they open it, and what they can already reach. Each sentence then has to earn its place with that reader.

- **Assume a smart reader.** They can search, follow links and read code. What they may lack is the context of the domain, and that is what the doc supplies.
- **A reader outside the team wants to use the system.** Complete internals work against them. Keep a small internal detail only when they would ask about it and it helps them understand the system.
- **A reader inside the team can open the code.** Quoting values and code back to them adds nothing. Give them why the system is the way it is: the business rule or the product goal behind it.
- **General first, then specific.** A doc tells a story that starts at the point and moves towards the detail. A reader who stops or skips ahead should still leave with the main points. Follow a general statement with a short example, in the same paragraph when it takes a sentence or two, and say how the example fits. A tutorial is the exception: it starts from the concrete case and builds towards the general.
- **Main line before exceptions.** Not every special case belongs in the main text. Let the reader understand the intention first, and put the exceptions that matter to them in a separate paragraph or section; a how-to links to a rare case. A condition that decides whether the reader does a step is different: it goes before the step.
- **Say it once.** A paragraph does not restate itself and does not close on a conclusion.
- **Do not copy what the system holds.** Code, config values and lists of entities such as services go stale at the next change. Generate them, or trim them to the examples that help and say where the full set is.
- **Write values for a person.** "5 hours (300 minutes)" reads at a glance; "300" makes the reader work out what the machine was told.

## Voice

The reader should come away understanding the point, not feeling they were told something they ought to have understood. Write so that each sentence carries the reader to the next one.

- **Explain, don't rule.** Say what something is for and why it holds. "These guide any future design work" lands better than "so it belongs here".
- **Connect the ideas.** A run of short verdicts ("X. Y. Z.") leaves the reader to rebuild the links. Join them with the reasoning that ties them: "X, so Y, while Z."
- **Avoid compressed, authoritative phrases.** Phrases like "survives unchanged", "it holds", "so it belongs" and "written close to" sound final but carry little. Say plainly what happens and when.
- **Pace the point.** State the point, show it with the example, then say what follows from it.
- **Don't count when the count doesn't matter.** "Two caveats matter here" or "Three consequences follow" adds a number the reader has to hold and nothing else. Keep a number only when it is part of the content, such as the seven horizons of a model.
- **No forced enumerations.** A list of three or more that exists to fill a pattern, especially when one item is a detail of another, reads as padding. Say the point the section is for.
- **No signpost lead-ins.** Drop "A concrete case shows the problem" and similar; open the example directly, for instance with "Suppose…".

## Sentences

- **One idea per sentence, as short as carries it.** A sentence is as short as it can be and still transmit its point. A hard fact takes a short one, and reasoning that has to travel with the fact takes a longer one. Too short fails as well: shorthand makes the reader stop and interpret each word. There is no word cap.
- **One topic per paragraph.** A paragraph that moves to a second topic becomes two. The reader takes a paragraph as one unit, so a second concern inside it is the one they miss.
- **Active voice.** Name who acts: "the storefront reads the price", not "the price is read".
- **Verbs over nominalizations.** "Validate the input", not "perform validation of the input".
- **No filler.** Cut the stock padding phrases listed in `llm-tells.md`.
- **Backtick every angle-bracket placeholder** in prose (`` `<date>` ``, `` `<module>` ``). A bare one is parsed as raw HTML and disappears in Markdown viewers. Fenced code and YAML frontmatter are exempt.
- **Plain verbs.** "Is" and "has", not the inflated substitutes catalogued in `llm-tells.md`.
- **Sentence-case headings; bold only for a defined term or a rule label; no emoji.**

## Words and terms

- **Readable names first.** Refer to things by what they are (Vision, Target architecture, Plan); numeric labels such as H5 are secondary shorthand for tables and figures.
- **One term, used consistently.** Once a term is agreed, use it everywhere and never drift back to an older one ("horizons", never "levels").
- **Avoid names that are taken.** Don't reuse the name of a known or trademarked model, even when it fits.
- **Pick words that don't overclaim.** "Invariant" promises something will never change; if the text argues that it can change, use a plainer word such as "constraint".
- **Introduce before use.** Define a term or a component before an example relies on it. Say what a thing is before explaining how to use it.
- **Be explicit about who does what, and where.** An instruction that leaves the actor or the place open counts as badly written.
- **Name teams, and link where to reach them.** Refer to a team, not a person or a specific role, because people and roles change. "Ask team X" becomes a link to the team's communication channel, labelled with the channel name. Links to lines of code are the opposite case: they go stale, so `docs-management` limits them.

## Examples

- **Anchor a point in a short concrete case.** A scenario lands better than a principle, and a partial example is enough. A diagram does the same job for a complex sequence or non-trivial logic.
- **Use a generic domain the reader knows.** Draw examples from common software projects such as an online shop, logistics or hospital management. Avoid terms and examples the reader is not familiar with: an example only helps when the reader already understands its setting.
- **Tag every example with its context,** such as the horizon it applies to and the domain, so it can't be read against the wrong reference.

## Structure and claims

- **Keep the framework separate from its implementation.** Roles, tools and processes an organisation would use to run the model (drivers, sponsors, a specific record format) don't belong in the model itself; they overload it.
- **Don't commit the error the text argues against.** A piece about not prescribing mechanisms too early must not prescribe one.
- **Back framework claims with literature.** Anything presented as part of the model needs a source, or an explicit note that it is the author's position.
- **Graphs over formulas for a general audience.** Keep a formula if it helps, but explain the rule with a chart or diagram that an engineer can read at a glance. Every figure is introduced in the text before it appears, and every series is labelled.

## Sources and quotes

- **Link to the record, not to someone talking about it.** Each reference points to where the work itself is registered: the DOI, the publisher's page, the official filing or the author's own post. A blog post, glossary or summary that reports what an author said is not a reference to that author.
- **Prefer the registry over a loose copy.** A PDF on a course page or a mirror is a copy of the source, not its record. Use the DOI or the publisher's page, and keep the copy only if no record exists online.
- **Quote the author's own words, checked against the original.** If a quote can't be checked in the original, turn it into a paraphrase instead of keeping it in quotation marks.
- **Attribute a claim to whoever actually made it.** When one paper cites another for a figure, go to the original. In Planning Horizons, the 39% figure came from Aghajani et al., while "documentation goes stale silently" was Tan et al.'s point; both had been credited to Aghajani.
- **Say what the source says, at its strength.** "Might remain useful" is not "often remains useful", and "numbered records" is not "dated, immutable entries".
- **Books without an online record** are cited with publisher and ISBN and no link.
- **Fix a bad reference rather than delete it.**

## Verification pass

Style edits do not make content true. The last step of every doc pass is verification. Open each link and confirm it resolves to the claimed work. Compare each quotation with its source word for word. Re-run each command to confirm the output the doc states. Fix or cut whatever fails.

The lint script (`scripts/lint-prose.sh`) finds surface tells, and it warns about a sentence over 30 words or a paragraph over 6 sentences. A warning is a prompt to read again, not a limit. The script cannot find an unsupported claim.

## Before and after: voice

These rewrites come from the Planning Horizons paper. The "after" column is the reference for the voice.

| Before | After | What changed |
| --- | --- | --- |
| Outer horizons hold only slow-changing statements, because of reach, not distance. | Outer horizons should hold only statements that change slowly. The reason is their reach rather than their distance: their alignment cost is high, and it has to be paid back over a long life and across many consumers. | A verdict becomes an explanation of why |
| Nearer horizons are the reverse. Alignment is cheap and reach is narrow, so they can hold fast-changing detail, but only when written close to use. | Nearer horizons work the other way around. Their alignment cost is low and their reach is narrow, so they can hold detail that changes quickly, as long as it is written shortly before it is used. | "Written close to use" said plainly |
| Deferring a decision preserves options. Disseminating a decision takes time. The right moment depends on how many people have to absorb it. | Deferring a decision keeps options open, but a decision also takes time to reach everyone who has to act on it. The right moment therefore depends on how many people must absorb it. | Clipped sentences joined by their reasoning |
| Two points from Larson are central here. First, his model works bottom-up. Second, he warns that generic statements create only the illusion of alignment. | What matters most here is that his model works bottom-up, from concrete decisions to general direction. He also warns that generic statements create only the illusion of alignment. | Count and "First / Second" dropped |
| Behind that statement are two architectural decisions. | Behind that statement are real architectural decisions: "Prices are updated and published by the pricing service. The storefront makes no remote calls while serving a page". These serve as a guideline to any future design work, independent of any implementation decisions or limitations that might appear. | Count dropped; says what the decisions are for |

## Before and after: reader and order

The domain is an online shop. Each "before" is correct and still fails its reader.

| Before | After | What changed |
| --- | --- | --- |
| The session timeout is `session.timeout=18000` in `config/app.yml`, read by `SessionManager.expire()`. | A checkout session ends after 5 hours (18000 seconds), so a shopper who comes back the same day finds the basket still filled. The value is set in `config/app.yml`. | For a reader inside the team: the reason first, the value written for a person, no code quoted back |
| The order API writes the order to the `orders` table and publishes `order.created`. The stock worker consumes the event and decrements `stock_level`. | Placing an order reserves the stock. The reservation can take a few seconds, so read the order status before you show a confirmation. | For a reader outside the team: internals out, the one detail they would ask about kept |
| A shopper adds a lamp at 23:58 and pays at 00:03, and the lamp ships with the next day's orders. Orders therefore take their delivery slot from the payment. | An order takes its delivery slot from the time of payment. A lamp added to the basket at 23:58 and paid at 00:03 ships with the next day's orders. | General statement first, then the short example that shows it |
| Refunds, except for gift cards and digital goods, and unless the shopper paid by invoice, go back to the original payment method. | A refund goes back to the payment method of the order. Gift cards, digital goods and invoice payments are handled differently, see "Refunds that take another route". | The main line reads on its own; the exceptions have their own section |
| A table of all fourteen payment providers, each with its config file, timeout and retry count. | The shop accepts cards, bank transfers and wallets. Each provider has one file in `payments/providers/`, and that folder is the full list. | A list the system already holds is trimmed to what the reader needs, with a pointer to the full set |
| Ask the product manager of the payments team before you add a provider. | Ask the payments team in [`#payments-help`](https://chat.shop.test/payments-help) before you add a provider. | A team instead of a role, with a link to where it can be reached |
| The cache is cleared on every deploy. This means that after each deploy the cache is empty, so deploys always reset the cache. | The cache is cleared on every deploy. | Said once, no closing restatement |
