# A fifth-scale positive terminal for moving modular first/second-moment relations

**An original eight-root upper, not a signed surrogate.** Let the two physical four-root records in the scalar moment have the same nonzero **exact** score \(t\). Color a record \(e=(x,u;y,v)\) by its raw ordinary and quadratic *defects* modulo a test prime \(p\):
\[
 m_p(e)=(x+u-y-v,\ x^2+u^2-y^2-v^2)\pmod p .
\]
At a raw-injective place, even at \(p\asymp n\ll M\), any one modular color in that exact score has \(O(M^\epsilon n)\) actual records. More generally the correct price is \(O(M^\epsilon \sum_a |A_a|^2)\), the true input residue-collision count, not the largest possible interval lift and not \(p\). Therefore **any** bounded-Schur-norm relation between the two colors, which can change at every exact \(t\), contributes at most the full target \(O(M^\epsilon n^5)\) on such places. Without needing raw injection, the same fifth-scale upper holds for their average over an ordinary prime bank around \(n\), including actual within-record residue collisions. Unlike the [witness-arc transfer](support-induced-necklace-witness-half-moment-transfer.md), this terminal is on the *original* scalar \(t\) itself.

This is not the full scalar moment: on the unrestricted pair the two colors need not obey any sparse relation. These coordinates are signed sums of individual roots and their squares. In particular they are **not** the CP47 edge voltage \(H\), nor the multiplicative quotient \(Q\), nor merely the same upper chord score. No independent signed lower is supplied.

## 1. Newton forces the signed residue types to form disjoint blocks

Work on the actual nonzero-chord part \(P(x)\ne P(y), P(u)\ne P(v)\), \(t=P(x)+P(u)-P(y)-P(v)\). Let \(L\ll_{P,\epsilon}M^\epsilon\) be the uniform number of ordered representations of a nonzero ordinary cubic difference. Fix \(p\nmid 6\operatorname{lc}(P)\). For now require the positive residue multiset \(\{x,u\}\) and the negative one \(\{y,v\}\) to share **no** residue; repetitions of the same sign are fine. Fix \(t,m_p\). The signed measure
\[
       [x]+[u]-[y]-[v]\quad\text{on }\mathbf F_p
\]
has prescribed first three power moments: the cubic one follows from the actual \(P\)-score and the first two. Suppose two candidate signed types have a common positive residue. Cancel one copy on the two sides of their formal equality of moments. This leaves two triples with the same sum, square sum, and cube sum. Newton's identities (as \(p>3\)) make their monic cubic polynomials equal and hence the triples equal as multisets in \(\mathbf F_p\). Thus the signed measures agree **as integer multiplicity vectors indexed by residues**, not just in a quotient of the label group. Since neither type has internally canceled signs, their positive multisets and their negative multisets coincide separately. A common negative residue works the same way. No condition on \(t\bmod p\) was used.

Consequently the distinct signed types in this exact level and modular color use pairwise disjoint positive supports \(U_\tau\), each of size at most two, and, independently, pairwise disjoint negative supports \(V_\tau\), also of size at most two. This stronger statement uses a common *residue* of any possible genuine anchor, not necessarily a shared integer or even a chosen edge in a prepared graph. In the underlying bipartite graph of possible raw anchor residues, every connected component is contained in one \(U_\tau\times V_\tau\). This is true for four-root records at a fixed scalar; an arbitrary coloring on a free transition graph does not have this property.

Put \(a_j=\#\{x\in A:x\equiv j\bmod p\}\), \(D_p(A)=\sum_j a_j^2\). With \(c_{p,t}(m)\) the **integer** number of clean original records of that color, choose raw anchors \(x,y\) in the type and then lift the actual nonzero \(P(u)-P(v)=t-P(x)+P(y)\) at price \(L\). By disjointness and Cauchy,
\[
 c_{p,t}(m)
 \le L\sum_\tau \left(\sum_{i\in U_\tau}a_i\right)
                    \left(\sum_{j\in V_\tau}a_j\right)
 \le 2L\,D_p(A).                                                  \tag{1}
\]
At a raw-injective place \(D_p(A)=n\). In fact the *modular anchor* graph of a single color on such a dictionary is a disjoint union of subgraphs of genuine \(K_{2,2}\)'s; a positive connected supplier with many different anchors cannot live in just one such block. The assumption of the original project that the cubic scores themselves have an injective signed dictionary is stronger than raw residue injectivity on that dictionary.

## 2. Same-level moving relations and average primes, including bad records

Let \(T_t\) be the total number of true four-root records with this nonzero scalar and prescribed nonzero chord signs. We have \(\sum_t T_t\le n^4\), \(T_t\le Ln^2\). For each \(p,t\) let \(K_{p,t}(m,m')\ge0\) be a kernel on the two-dimensional modular moment labels with \(\ell^2\) operator norm \(\le B_0\); it may depend on the entire input and on the original \(t,p\), but not assign a different relation separately to each *unrecorded* source within the same \(m\). Then the original clean pair sum at that scalar is bounded by
\[
 \langle c_{p,t},K_{p,t}c_{p,t}\rangle
 \le B_0\sum_m c_{p,t}(m)^2
 \le 2B_0 L D_p(A) T_t.                                           \tag{2}
\]
E.g. a union of a bounded number of partial matchings, a bounded set of affine transports **with bounded reverse degrees**, or any uniformly Schur-bounded relation is admitted. Arbitrary fixed per-atom subunit masks only reduce a nonnegative upper. At a single good place per scalar, even if its choice varies with \(t\), (2) sums to \(O(B_0 L n^4\max_t D_{p(t)}(A))\) on clean records. Multiple original divisor choices per scalar cost their true multiplicity; the independent-prime averaging below cannot be silently substituted for a sparsely selected divisor of \(t\).

For a bank \(\mathcal P\) of \(J\) allowed primes in \([b,2b]\), \(b>3\), and roots in \([-M,M]\), the exact soft large-sieve input here is elementary:
\[
 \frac1J\sum_{p\in\mathcal P}D_p(A)
 \le n+O\!\left(\frac{n^2}{J}\frac{\log(2M)}{\log b}\right).
\]
Each pair of distinct roots contributes only through the prime divisors of their nonzero difference. We can remove the clean-record restriction in this **average**. Actual repeated-root four-records number \(O(n^3)\) over all scalars, and each has at most \(Ln^2\) original partners. A nonrepeated four-record fails residue cleanness at at most \(O(\log(2M)/\log b)\) primes (check its at most four nonzero cross sign differences). The number of all exact scalar record pairs is at most \(Ln^6\), and each kernel entry is at most \(B_0\). Accounting for either member of the pair gives
\[
 \frac1J\sum_{p\in\mathcal P}\sum_{t,e,e'}
        1_{\{\mathrm{score}(e)=\mathrm{score}(e')=t\}}
        K_{p,t}\big(m_p(e),m_p(e')\big)
 \ll B_0 L\left[n^5+\frac{n^6}{J}\frac{\log(2M)}{\log b}\right].    \tag{3}
\]
The sum is on the stated original nonzero-score/chord part. Actual repeated roots are allowed in (3); previously removed zero chords and \(t=0\) obey the standard easier original bounds. For a full bank at \(b\asymp n\), (3) is \(B_0 M^{o(1)}n^5\). Equivalently, one may preselect a place for which both \(D_p(A)\) and the **unmasked** bad original pair count are within constant multiples of their means; (2) then applies to every subsequently chosen uniformly bounded relation there. No assumption of independence between the modular coordinates themselves was used.

**What this cuts / what it does not.** If a proposed scalar-excess mechanism would place a fixed proportion of the original mass inside bounded two-way dependencies between these raw moment tags over a positive-density bank, it contradicts (3). Conversely a genuine \(n^{5+\delta}\) excess must escape such projections on most primes, including their untrimmed residue aliases priced above. Old marked \(p\mid t\) can use (1)–(2) when the original raw dictionary is injective and the weights and multiplicities are checked; it cannot use (3) just because \(p\) is large. Closure of the main problem still needs an arithmetic reason forcing an adequate dependency, or an estimate on the escaping pairs. For squarefree products the signed type may independently exchange the two slots at each prime; do not identify the resulting boxes with one fixed two-element support mod the entire product without paying these swaps.

[Exact regression](../experiments/check_support_modular_moment_type_schur.js) checks 184,560 true clean records of \(x^3-3x\) on a signed input, 45,560 original scalar/modular color cells across six primes, 51,076 signed residue types, and every endpoint readback and (1) even when the raw mod-\(p\) dictionary is noninjective.