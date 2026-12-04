# Separate the two real prime scales: all rich double-affine slope pairs pay on a full original positive source

**Positive theorem; no slope assumption.** Suppose \(E_8(P,A)=T\ge n^{5+\delta}\) at polynomial height with \(P(X)=X^3+\kappa X\) on the usual one-sign tail. There is a genuine old binary-score CRT source of mass \(\ge T/L\), \(L=M^{o(1)}\), on which cells substantially supported by *any* two shared-head native affine score/gap profiles have power-small mass relative to \(T\). The two slopes, both intercepts, and their relation (or absence of any relation) are completely unrestricted at each cell. The reason the characteristic term in [Lewko, arXiv:2609.27023v3, Theorem 1 and the rich-line estimate (16)](https://arxiv.org/html/2609.27023v3) can now be removed is that the first marked prime is selected polynomially smaller than the second **before** the scalar extraction. This does not transplant a signed word estimate from an equal-scale book, nor claim that general positive scalar excess already has such affine patches.

More precisely fix \(0<\beta<\gamma<\delta\), let the two bank scales be \(P_0=n^{1+\beta}, Q_0=n^{1+\gamma}\) (one may take \(\gamma<1\)). Choose fixed small \(\epsilon>0,\nu>0\) with room in \(\beta+\nu<\delta,\ 2\epsilon<\gamma-\beta,\ 3\epsilon<\nu,\ 2\epsilon<\delta\). On the source below, if the genuine complete vertices in a cell of size \(a\) have a common-profile witness of size \(A\ge a n^{-\epsilon}\), that entire cell can be paid. Small parents may be dropped first. The sum over these qualifying cells is \(o(T/L)\), indeed a fixed power saving with parameters taken strictly inside the displayed margins. Use witnesses in the actual cell, with a fixed finite order of the four physical roles. Do not place the two profile equations on independent rows.

## 1. Construct the actual unequal-scale original source with binary *sums*

For clarity, here is the positive binary-sum version of the [superlinear double-axis supplier](original-superlinear-two-axis-ambient-exactification.md) and [singleton physical CRT cells](support-native-crt-single-pair-matrix.md). We include it because a signed first-band theorem for directed differences need not have the present positive-sum role order. A binary pair \(u=\{x,w\}\) has exact score \(S(u)=P(x)+P(w)\), nonresonant with at most \(L\) actual lifts on the positive tail (the usual cubic sum factorization). The polynomial \(C=\sum_{x\ne w}e(\theta S(x,w))\) has fourth moment \(\gg T\): it is \(F(\theta)^2-\sum_xe(2\theta P(x))\), and the latter has fourth moment \(Ln^2\). Ordered versus unordered pairs differs by a constant; choose a fixed order or finitely many role orders.

At a candidate first prime \(p\asymp P_0\), a physical root is eligible when it is nonzero and its signed raw and score values are unique in the entire ambient input mod \(p\). Each root loses only \(Ln\) primes by factoring its nonzero pairwise differences and sums. For each physical pair discard also the primes at which its \(p\)-class has more than \(Ln^2/P_0\) ambient competing pairs (increase \(L\) if needed). For each distinct exact-score competitor the nonzero score difference has \(O(1)\) root-scale prime divisors; the equal-score exceptional multiplicity is \(L\). Markov over the prime bank gives a fixed positive probability of eligibility for each particular pair. Thin eligible actual pairs to equalize their unconditional inclusion probability to a common constant \(\lambda>0\). For the resulting physical binary-pair polynomials \(C_p\), Jensen on the bank/coins gives \(\mathbb E\int|C_p|^4\ge\lambda^4\int|C|^4\).

Write \(r_p(t)\) for true pairs of these binary pairs of exact score difference \(t\). The translated positive projector gives
\[
      \sum_{t:p\mid t} r_p(t)^2
       ={1\over p}\sum_{j\bmod p}\int |C_p(\theta)|^2
                             |C_p(\theta+j/p)|^2d\theta
       \ \ge p^{-1}\int |C_p|^4.
\]
Sum the bank before claiming a lower: it has \(\gg P_0/\log P_0\) primes. The \(t=0\) term is at most \(LP_0n^4=o(T/L)\). Freeze an attaining family of true first masks. We have \(\sum_{p,t\ne0:p\mid t}r_p(t)^2\gg T/L\), and \(\sum r_p(t)\le Ln^4\) by bounded prime divisibility.

Now take an independent bank \(q\asymp Q_0\) (not the first prime's scale). Its common support \(B_q\) consists of ambient signed/raw and score-isolated roots; it does *not* depend on \(p\). For a fixed first four-root row, all but \(Ln\) of the second primes satisfy its root screens; omit \(q\mid t\). For each of its two binary pairs, the previously bounded list of first-score competitors rules out just \(L(1+n^2/P_0)=o(Q_0/\log Q_0)\) primes where its CRT cell contains a **different exact score**. Each surviving cell contains at most \(L\) physical binary pairs in total. Independently choose one actual unordered pair in each such \((p,q)\) CRT cell, shared across *all* first levels \(t\). The two cells of the row are distinct since \(q\nmid t\). Its probability, averaged over this bank, of retaining the actual full row is at least \(L^{-1}\). This also deals with the two pairs of a first row needing four distinct actual roots: shared roots plus \(p\mid t\) contradict ambient signed score isolation for a nonzero \(t\).

At each fixed first \(p,t\), bin the remaining genuine four-root rows by the upper score mod \(q\). Jensen over the actual bank and these bins shows their squared populations, summed over all \(q\), are \(\ge r_p(t)^2/L\). Freeze one joint family. Thus we have original eight-root comparisons with both \(p\mid t\ne0,\ q\mid h\), where \(h\) is the transverse difference of the two upper scores and also of the two lower scores. The \(h=0\) cost is \(L Q_0 n^4=o(T/L)\) by the exact binary fibres and the preceding single-mass sum. For \(h\ne0\), a mark \(q\) attaches only divisor-many times; if also \(p\mid h\), each fixed first row has at most \(Ln^2/P_0\) possible companion upper pairs followed by \(L\) complementary lifts. This costs \(Ln^6/P_0=o(T/L)\). Remove remaining raw endpoint coincidences by the project's original \(Ln^5\) collision payment (both nonzero increments have bounded prime attachment). Hence the surviving genuine marked comparisons still have \(\gg T/L\). All dyadic comparisons in this note are on these actual positive counts. A separate first-band or operator statement must keep its own weights; no new CP20 lower at elevated primes is assumed.

Reassemble the four exact binary scores into their original rectangle. A vertex is a true ordered \((x,w;y,z)\) with \(S(x,w)-S(y,z)=h\). A cell for fixed \(h,q,p\) is determined by the upper residue \(S(x,w)\bmod p\); the lower residue is that value minus \(h\). A vertex in the cell has one \(q\)-column since \(q\mid h\). No column repeats because the binary-pair representatives were fixed for this \((p,q)\). Different columns have unequal exact upper scores, with difference divisible by the actual \(p\). One global pool \(V_{h,q}\) contains the original complete vertices on \(B_q\) at this \(h\); write its size \(m\). Any further \(p\)-specific eligibility merely selects some of these vertices. On fixing \(p\), its canonical cells use each vertex at most once (or a bounded number of times for the fixed role convention). In particular
\[
              \sum_{p,\mathrm{cells}} a\ll P_0 m.                       \tag{1}
\]
This is a sum of **vertex incidences**, not of pairs, and does not say the \(p\)-marks are known after exposing one vertex.

## 2. Get above the first projection's *actual* finite-field density floor

A given \(h\ne0\) attaches to \(O(1)\) such \(q\)'s. Thus \(\sum_{h,q}m\le Ln^4,\ \sum_{h,q}m^2\le L T\); these are dominated by the original ordered exact scalar layers. Use (1) to pay two types of small parent:
\[
 \sum_{h,q,p,\mathrm{cells}:a\le n^\nu}a^2\le L P_0 n^{4+\nu},\qquad
 \sum_{h,q,p,\mathrm{cells}:a< m n^{-\epsilon}/P_0}a^2
                                      \le L n^{-\epsilon} T.           \tag{2}
\]
Both are power-small relative to the actual marked lower. These payments are why one may compare \(m\) to the *specific* surviving \(a\), rather than guessing \(a\simeq m/P_0\) from an average. On every other qualifying cell, its actual witness size satisfies
\[
             A\ge n^{\nu-\epsilon},\qquad
             {A\over m/q}\ \gg\ (Q_0/P_0)n^{-2\epsilon}.                \tag{3}
\]
The second right-hand factor is polynomially large. At equal bank scales this advantage is absent: the finite-field \(m/q\) term must not be silently removed.

## 3. Use the external prime-field incidence theorem, twice, on actual physical projections

The cited paper's Theorem 1 gives \(I(X,\mathcal L)\le 3(|X||\mathcal L|)^{2/3}+|X|+|\mathcal L|+|X||\mathcal L|/q\) for \(X\subset\mathbf F_q^2\). In particular the number of lines with at least \(b\) points is \(O(|X|^2/b^3+|X|/b)\) when \(b>C(1+|X|/q)\). We use it only with distinct native projected points and distinct native lines; subpower multiplicities are reinstated. Neither infinite-field ST nor freely discarding the characteristic term would justify the splice.

Map each actual \((x,w;y,z)\) to two points
\[
       (U,G_1)=(x-y,P(x)-P(y)),\qquad
       (V,G_2)=(x-z,P(x)-P(z)).
\]
The first image has fibre at most \(L\): nonzero gap/score fixes the actual chord up to signed reflection by the squared-midpoint formula and signed native injectivity; the remaining nonzero exact binary difference has \(L\) lifts. For a fixed first affine line \(\ell: G_1=\alpha U+\beta\), its complete true population \(m_\ell\le Ln\) by fixing the head \(x\), a bounded-degree native first mate \(y\), then the exact remaining pair. **Inside this same first-line pool** the second-image multiplicity is bounded: its gap/score fixes actual \(x,z\), then the first line has at most three actual \(y\)'s and the exact \(h\) reads \(w\). These are the unchanged physical records, not two independent sets of \(m_\ell\) projected points.

Form witness unions over all original \(p\)-cells by their actual pair of profile lines \((\ell,\ell')\). A genuine marked pair in one such union attaches to only \(O(1)\) primes \(p\mid S(v)-S(v')\ne0\), and at this \(h,q,p\) its canonical cell is fixed. A union of size \(b\) therefore costs at most \(Lb^2\) genuine comparisons across all the contributing cells. It is legitimate to enlarge to all rows on those two lines for incidence upper bounds, but the original prime attachment was just proved on actual compared pairs.

On a size dyad \(B\le b<2B\), \(B\gtrsim A\), each participating first line has \(m_\ell\ge B\). By (3) its threshold even after the first multiplicity loss is above \(C(1+m/q)\). The rich-line bound on the first projection and dyadic summation therefore give
\[
             \sum_{\ell:m_\ell\ge B} m_\ell\ll L(m^2/B^2+m).
\]
Also \(\sum_{\ell:m_\ell\ge B}m_\ell^2\ll Lm^2\) **without** a \(qm\) diagonal: on a rich first line of size \(B\gg L\) almost all ordered pairs project to distinct points; two distinct points determine at most one line. At fixed \(\ell\), use the rich-line theorem on its second projection: its threshold \(B\) is polynomially large whereas \(m_\ell/q\le Ln/Q_0=o(1)\). The cost at this \(\ell\) is \(\ll L(m_\ell^2/B+B m_\ell)\). Summing the two first-line bounds gives \(\ll L(m^2/B+Bm)\) on this dyad. All unions have size \(\le Ln\). Hence direct genuine witness comparisons at \(h,q\), across original \(p\), cost \(\ll L(m^2/A+nm)\).

For dyadic \(a,A\) passing (3), return from marked witnesses to whole **original** cells by the actual factor \(O((a/A)^2)\le O(n^{2\epsilon})\). For near-full witnesses that are not already pairwise private use the positive supplier's genuine private subset; the cell charge requires \(\gg A^2\) actual admissible witness comparisons or the comparable set of all distinct columns with the same nonzero \(p\)-divisor property. The latter also suffices: the singleton cells and their unequal true scores ensure the divisor attachment, even if an enlarged pair was not in the final filtered scalar corpus. Summing \(h,q\) gives
\[
           \ll L n^{2\epsilon}\bigl(n^5+T/n^{\nu-\epsilon}\bigr) .
\]
Along with (2) this is power-small relative to \(T/L\) with the stated margins. This **removes the entire rich two-port affine-score sector on a rederived positive corpus**, even when the slopes occupy the entire native plane. It is not an upper for the arbitrary remaining diffuse corpus and does not manufacture a comparable original scalar-to-signed trace lower. The unrestricted scalar theorem remains open.

[Finite regression](../experiments/original-separated-banks-double-incidence.js), using actual \(h=9557,\ q=503\), four different smaller original \(p\)'s, one common 28-root \(B_q\) and singleton binary-pair CRT cells, reads the same seven original ordered marked fixtures, checks the cell partition, all nonzero exact divisor attachments and 28 small-parent inequalities. It checks the arithmetic interfaces, not an asymptotic rich example.
