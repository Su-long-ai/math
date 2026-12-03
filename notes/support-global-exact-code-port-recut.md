# Global exact-code polarization removes the refined center columns before the physical two-port phase

This is a constant-loss **actual positive-source recut** of the original C04 cross-code wedges and C02 physical two-port construction, before phase or boundary selection. It keeps the exact original \(1/(N_g^2N_hN_k)\) walk weights. The old port split assigned a color to each center/leaf incidence and chose the first admissible chord at each incidence. Both can instead be chosen globally. More importantly, the exact cross-code inequality can be forced by the same global split, so there is **no refined \((r,\sigma)\) correction column** in the recut operator. The scalar eighth stays open; the recut does not give a nonprincipal-character lower.

## 1. The exact code is a vertex difference

Fix the genuine original nonzero level \(t\) and its first prime. Keep every four-root record's original row \(g\) and weight \(w_r=1/N_{g(r)}\). The [C04 original cross-code wedge](https://github.com/Su-long-ai/math/blob/research/c04-codegree-transfer/notes/c04-row-normalized-cartesian-cross-code-wedges.md) is an ordered \(s-r-u\) with \(r\) endpoint-disjoint from both leaves, with \(g(r)\ne g(s),g(u)\), and original C02 exact turn codes \(\lambda(r,s)\ne\lambda(r,u)\).

Here the code is specifically
\[
 \lambda(r,s)=\big(\Psi(r)-\Psi(s),\,\Sigma(s)-\Sigma(r),\,\Tau(s)-\Tau(r)\big),
 \qquad {\cal C}(s)=(\Psi(s),\Sigma(s),\Tau(s)).
\]
These are the exact vertex quantities of [C02 CP06 §§1,5–6](https://github.com/Su-long-ai/math/blob/research/c02-projected-fiber-energy/checkpoints/c02-rooted-j-natural-turn-code.md); no modular or truncated code is substituted. In particular
\[
 \lambda(r,s)=\lambda(r,u)\quad\Longleftrightarrow\quad {\cal C}(s)={\cal C}(u).
 \tag{1}
\]
The sign on the first difference is immaterial for (1). No high-multiplicity claim on any individual feature is required.

The [physical C02 CP23 choice](https://github.com/Su-long-ai/math/blob/research/c02-projected-fiber-energy/checkpoints/c02-weighted-port-split-b04-walks.md) exposes the center ports \((x,y_1),(x,y_2)\) in a fixed center role convention. The first root of the selected outer positive-negative chord really is the walk boundary (see [C03 CP37 §1](https://github.com/Su-long-ai/math/blob/research/c03-normalization-audit/checkpoints/c03-fixed-edge-book-one-sided-boundary-level-fibre.md)). [C02 CP22 §2](https://github.com/Su-long-ai/math/blob/research/c02-projected-fiber-energy/checkpoints/c02-cartesian-good-wedge-role-switch.md) guarantees an exact B04-admissible choice among the four candidate outer chords at either port. For a recut on the modular B09-live branch, start with the already genuinely live wedges on which there is an allowed modular choice at each port. The exact B04 lemma **alone** does not guarantee any stipulated additional modular unit conditions.

## 2. One simultaneous global selection

Take the following mutually independent finite random choices on the original record catalogue:

1. One **physical root** bit, requiring every root of a center to have bit 0 and every root of either outer record bit 1.
2. One bit per **original row** \(g\), requiring centers to have row bit 0 and both types of outer records row bit 1.
3. One bit per **exact feature class** \({\cal C}\), assigning all outer records in that class to left or right.
4. One uniform choice of one of the four actual positive-negative chords per outer record. A record goes to at most one port, so one choice suffices; equivalently one may choose a dictionary for each port independently.

For a true ordered wedge \(s-r-u\), center/outer endpoint-disjointness guarantees consistency of 1 (probability at least \(2^{-12}\)); even if \(s,u\) share an outer root, its requested bit is 1 twice. Original row separation ensures consistency of 2 (probability at least \(2^{-3}\)), also if the two leaf rows coincide. By (1), the two distinct leaf feature classes have independent bits and the ordered left/right requests have probability \(1/4\). The leaves are distinct physical records; after the split their choices in 4 are independent. For each known live wedge, the probability that both of its selected chords coincide with one admissible pair of choices is at least \(1/16\). This last comparison can simply use its original known-good choices; it does not transfer a *label* from an unchosen physical chord.

Thus any positive live original subfamily of mass \(P\) gives mass at least \(2^{-21}P\) on one frozen simultaneous selection, **with exactly the old individual walk weights**. If the input additionally consists of genuinely outer-disjoint wedges, one may use three physical root colors, requiring centers/left/right to be on three different colors. This replaces \(2^{-12}\) by \(3^{-12}\) and makes the whole selected product root-private within each walk away from its intended center. This variant is not claimed on the possible outer-overlap branch.

On the frozen recut the original different-row and endpoint-disjoint masks are automatic consequences of vertex choices. Also every left neighbor and right neighbor have different exact feature classes, so the original exact cross-code inequality is automatic for **every product term**. No averaging of signed coefficients is involved in choosing this positive source. There may still be local live flags of the actual selected four roots; these are carried exactly. If additional filters had already been imposed on individual pairs of walks or on exact book labels, this construction does not make those filters separable. Rerun from the earlier source and only impose new filters with their own estimates.

## 3. Exact two-port factorization without a subtractive refinement

Keep the same actual one-port voltage and Mellin quotient, with the original choice of traversal and its true gauges. Let \(\phi_i(r,s)\) denote the signed unit on the selected physical transition (or zero on a prescribed inactive local chart). Use the actual source roles \(i=1,2\), common physical center record \(r\), globally fixed outer chord \(d_s\), and boundary \(a(d_s)\) equal to its actual first root. Set
\[
 \begin{aligned}
 X(a,r)
 &= w_r\sum_{\substack{s\in L\\a(d_s)=a}}
       w_s \phi_1(r,s),\\
 Y(r,b)
 &= w_r\sum_{\substack{u\in R\\a(d_u)=b}}
       w_u \phi_2(r,u).
 \end{aligned}
 \tag{2}
\]
Then the full signed boundary matrix for this recut is **\(K=XY\)**, with no refined \((r,\sigma)\) coordinates and no diagonal subtraction. This follows term by term: all pairs in the product have different exact \({\cal C}\) classes by construction, and their common center and its roles are unchanged. For unit choices \(\phi_i\) at a fixed actual frequency, this retains that frequency on the actual leg, not a new or independently selected character. The usual positive common-boundary argument can be run anew: if \(P'\) is the retained walk mass (a fixed fraction of \(P\)), the distinct-walk common-boundary mass is at least \(P'^2/n^2-P'\), since there are at most \(n^2\) ordered physical boundaries and each original walk weight is at most one. It does not discard same-internal-root or extra-root overlaps across different walks for free.

For a fixed boundary root and a test vector on centers, the target weights in (2) now depend only on the globally fixed outer chord and the actual original leaf record. Their lifts over any raw chord are of subpower multiplicity by the true fixed-\(t\) binary-difference theorem. Consequently a single-port signed raw pair estimate with independent vertex weights can be applied on this recut, as long as its remaining local flags and population hypotheses are checked. This could not be done directly with arbitrary per-center port routing or with the \((r,\sigma)\) refinement. It is **not** a claim of unchanged liveness for an already-selected lexicographic signed book, of independently fixed values of the two port phases, of the population at the original \(p\asymp n^2\) needed by a finite-field bound, or of a positive-to-nonprincipal lower. Full character averaging still includes the principal mode.

## 4. Genuine exact-\(t\) regression

[Regression](../experiments/check_support_global_exact_code_port_recut.js) uses eight positive exact-\(t\) A08 cube records at the genuine \(p=10007\), all 32 roots distinct both integrally and modulo \(p\). It derives the original chord-row populations from these 32 actual roots and computes each selected literal quotient's live conditions directly. The 336 original live ordered wedges have original weight mass approximately 17.79. Finite conditional expectation realizes a single global choice giving 18 new actual product walks of mass \(0.91666\ldots\), with six ordered physical boundaries. The regression reconstructs the product separately from its two global leaf catalogues, checks exact cross-code separation on each term, and checks the actual positive common-boundary and diagonal accounting. This is an exact-carry fixture, not an example of supercritical eighth-moment growth.
