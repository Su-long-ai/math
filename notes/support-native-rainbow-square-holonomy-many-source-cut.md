# Exact square-holonomy is a paid exception of the original signed rainbow

**Proved.** In a true thick fixed-\(t\) graph, prescribing square-trivial corrected-norm holonomy on four original edges costs a fixed power in the **same** weighted signed trace, even though the old edge primes are all different and the original small-\(R\) phases are arbitrary there. The same holds on both upper and lower true binary pairs, and for a sufficiently small menu of square classes depending only on the two exposed target vertices. This strengthens the earlier [quartic holonomy cut](support-native-rainbow-relative-cm-twist-holonomy.md), which did not address purely even relations. It does not identify the old Mellin quotient with this ordinary-norm holonomy.

## 1. Many independent exact square constraints on one real target

Use \(k\) actual source records with pairwise distinct source roots. Choose their upper binary pairs for definiteness. For the physical target pair \((a,b)\), let
\[
 F_i(a,b)=((a+b)-S_i)^4+3(a^2+b^2-A_i)^2,\qquad
 S_i=x_i+u_i,\quad A_i=x_i^2+u_i^2.
\]
These are exactly the corrected binary norms \(\Lambda\) in the prior notes. The same argument below applies to the lower pairs, which is a different choice of the two actual target slots.

Each \(F_i\) splits geometrically into two smooth distinct conics, and these \(2k\) conics are pairwise different, as proved in the preceding relative-twist note. Each is monic up to a nonzero constant in \(b\), with nonzero discriminant as a polynomial over the function field in \(a\). Their individual \(b\)-discriminants and pairwise \(b\)-resultants exclude only \(O_k(1)\) values of the actual first root \(a\). Thus for each remaining fixed \(a\), the polynomials \(F_i(a,b)\) are degree-four squarefree and have pairwise disjoint geometric roots. In particular their squareclasses are independent in \(\overline{\mathbf Q}(b)^\times/\overline{\mathbf Q}(b)^{\times2}\): take a valuation at a simple root exclusive to any one \(F_i\).

Consider \(d\) fixed independent binary linear relations with prescribed right-hand squareclasses:
\[
 \left[\prod_{i=1}^k F_i(a,b)^{e_{ji}}\right]=[c_j],
 \qquad e_{ji}\in\{0,1\},\quad \operatorname{rank}_{\mathbf F_2}(e_{ji})=d .
\]
All actual norms are positive. If desired these can be squareclasses over \(F=\mathbf Q(\sqrt{-3})\), since a positive rational square in \(F\) is already a rational square. For any nonempty fibre choose positive rational representatives \(c_j\) of height \(M^{O(k)}\) (the actual products from one solution are enough for this counting argument; in the intended application all right-hand sides are explicitly on the known reference target). For each fixed good \(a\), adjoin
\[
 \alpha_j^2=c_j^{-1}\prod_i F_i(a,b)^{e_{ji}}\quad(1\le j\le d).
\]
Independence above proves geometric degree \(D=2^d\) over the \(b\)-line, and the same degree over \(\mathbf Q(b)\); the cover is geometrically integral. Any actual solution of these class relations gives rational nonzero \(\alpha_j\) of height \(M^{O(k)}\).

Choose a bounded integral linear combination \(\vartheta=\sum_j m_j\alpha_j\) which separates all geometric conjugates. Such a combination exists with coefficients bounded in \(d\): each collision is a nontrivial linear equation on the coefficients and there are at most \(D(D-1)/2\) equations, so choose a point in a sufficiently large finite integer grid off these hyperplanes. The resulting minimal polynomial in \((b,\vartheta)\) is absolutely irreducible and has degree \(D\) in \(\vartheta\). Since every radicand is a polynomial in \(b\) of degree at most \(4k\), the \(\alpha_j\)'s and their linear combination are integral over \(\mathbf Q[b]\). Consequently the polynomial has coefficients in \(\mathbf Q[b]\); at infinity each conjugate has growth \(O(|b|^{2k})\) and its total degree is at most \(2kD\). In particular the projective degree is between \(D\) and \(2kD\). For the actual rational plane points \([b:\vartheta:1]\), the rational projective height is \(O_{k,d}(M^{2kd+1})\): every \(F_i(a,b)=O(M^4)\) on the physical height range, choose the \(c_j\)'s as a realized product, so each \(\alpha_j\) has rational height \(O_k(M^{2k})\), and clear the product of the \(d\) rational denominators. This does not assume integral square roots. In the intended relative relations each product contains just **two** norms, so \(H(\alpha_j)\ll M^4\), the plane height is only \(O_k(M^{4d+1})\), and the plane degree is at most \(4D\).

Apply [Binyamini–Cluckers–Kato, arXiv:2401.03982v2, Theorem 1 over \(\mathbf Q\) with projective dimension two](https://arxiv.org/pdf/2401.03982). Its uniform bound for an irreducible curve of degree \(D'\) and multiplicative projective height \(X\) is \(O((D')^2 X^{2/D'}(\log X)^{12})\) in this case. Thus for each fixed good \(a\) the number of actual possible \(b\)'s is
\[
 O_{k,d}\!\left(M^{(4kd+2)/2^d}(\log(2M))^{12}\right).
\]
In particular the exponent for the relative products in §2 is \(\beta_k=(8(k-1)+2)/2^{k-1}\) before polylogarithms and the true other-pair lift. For a fixed \(\varepsilon>0\) choose \(k\) large enough that \(\beta_k<\varepsilon/4\), and reserve the rest for the polylogarithms and divisor lifts. The same choice principle applies to general \(k=d+O(1)\). There is no assertion that one independent parity relation alone gives this bound. The exceptional target coordinates cost \(O_k(1)\) pairs when **both** roots are exceptional; otherwise use the other true slot to specialize the same symmetric polynomials. Sum over \(n\) available actual roots \(a\) and recover the other binary pair of the target by its prescribed exact score at the original exact \(t\). This proves \(O_\varepsilon(nM^\varepsilon)\) real target *records* for the \(d\) relations (reallocate \(\varepsilon\) to the divisor bound), uniformly in all old primes and labels. There is no modular completion in this step.

## 2. Convert many-source control back to four actual edges

Work at one thick old \(p,t\) cell, and let \(N\) bound either old vertex set. Use the actual positive graph before the small-\(R\) signed test and after its old prime marks/physical cut; any later edge deletion is safely majorized for the absolute count. For two target vertices \(v,w\), partition their common old source neighbors \(i\) by the exact squareclass
\[
 g_i(v,w)=\left[\frac{\Lambda_{iv}}{\Lambda_{iw}}\right]\quad
 \text{and write its bucket size }m(v,w,g).
\]
All four values involved in a square are exact positive integers attached to physical binary pairs. In particular the original primes of the four edges may differ and are not being used as group-character moduli in this partition.

The first moment satisfies \(\sum_{v,w,g}m\le N^3\). For the \(k\)-th moment expose the \(k\) source vertices and the reference target \(w\). If the sources are mutually root-private, belonging to one bucket for the unknown \(v\) says that, for \(i=2,\ldots,k\),
\[
 [\Lambda_{iv}\Lambda_{1v}]=[\Lambda_{iw}\Lambda_{1w}].
\]
These are \(d=k-1\) independent equations of the preceding form. Hence the number of actual possibilities for \(v\) is \(O_\varepsilon(nM^\varepsilon)\). If the \(k\) source records repeat an actual root, choose the offending pair by the old \(O(nM^{o(1)})\) shared-root degree at fixed exact \(t\) (choose its true other binary mate then use the exact opposite score divisor bound). After choosing all other vertices this contributes at most \(N^{k+1} nM^{o(1)}\) in total, including repeats of records themselves. Therefore
\[
 \sum_{v,w,g}m^k\ll_\varepsilon N^{k+1} nM^\varepsilon .
\]
By interpolation between moments \(1\) and \(k\),
\[
 \sum_{v,w,g}m^2
 \ \ll_\varepsilon\ 
 N^4\left(\frac{nM^\varepsilon}{N}\right)^{1/(k-1)} .
\]
This is exactly the raw upper for four old edges whose true ordinary-norm square holonomy is trivial. Indeed it counts two sources in the same bucket at the same two target vertices. Repeated true roots and repeated old primes can only reduce the raw count when removed. A particular other squareclass \(\sigma\), allowed to depend on the **two fixed targets** but not on the sources, has the same upper because \(\sum_g m_g m_{\sigma g}\le\sum_g m_g^2\). A menu of \(J\) squareclasses costs a factor \(J\). In contrast an arbitrary menu depending on an additional exposed source is not justified by this binning argument.

## 3. Keep the original pads and small-prime phases

On the polynomial-height fixed-power excess, take \(M\le n^{C_0}\), \(N=N_t\ge n^{1+\eta}\), and choose the above point-count \(\varepsilon\) small compared with \(\eta/C_0\). Choose \(k\) accordingly, and then the original independent small \(R=n^{\theta+o(1)}\) so that \(4\theta<\eta/(2(k-1))\), possible in the original target-only construction. Use the true positive masked source and its original density scale \(\rho_t=n^{-o(1)}\), and run the same small-\(R\) primitive signed test. The absolute signed mass of the squareclass exception is at most the previous count times \(n^{-12+o(1)}\), because the real trace vertex weights are the same and its phases have modulus one. This is power-small relative to the old lower \(n^{-o(1)}\rho_t^4N_t^4/(R^4n^{12})\). Thus the actual sixteen-root, four-distinct-prime signed rainbow can also keep nontrivial corrected-norm **square** holonomy on each of its two binary sides. Keep both by one union bound. Menus \(J\) obey the precise budget
\[
 JR^4\left(\frac{nM^\varepsilon}{N_t}\right)^{1/(k-1)}
 \le n^{-\gamma}
\]
for some fixed \(\gamma>0\). No approximation of the signed factors or reweighting of the old records occurs in the proof.

The argument also shows broad absolute squareclass ranks on actual \(k\)-source fans (any fixed family of sufficiently many independent parity relations fixes too few targets), but that weaker positive observation is not needed for the signed fourth-trace conclusion above. We do **not** assume that the native \(Q\) equals a function of the norm holonomy, or that a point on one of the four different old \(q\)-fields determines a sign at another prime. The next step is a genuine arithmetic relation or analytic average connecting these broad exact squareclasses to the old literal phase; the main scalar eighth moment is not proved.

## 4. Exact random edge twists diagnose squareclass non-gauge

For the fixed actual cell let \(V\) be the finite \(\mathbf F_2\)-space generated by its exact corrected squareclasses on one binary side. Draw a uniform character \(\psi:V\to\{\pm1\}\), and for any genuine old primitive \((\xi,\chi)\) let
\[
 \widetilde M_{\xi,\chi,\psi}(i,j)
   = M_{\xi,\chi}(i,j)\psi([\Lambda_{ij}]).
\]
This changes **edge** phases, not vertex weights; it is introduced only as a diagnostic, not as an identity with the old operator. Orthogonality on the actual finite squareclass space gives the exact formula
\[
 \mathbb E_\psi \|\widetilde M_{\xi,\chi,\psi}\|_{S_4}^4
 =\!\!\!\sum_{\text{old squares with trivial exact square holonomy}}\!\!\!
        M_{iv}\overline M_{i'v}M_{i'w}\overline M_{iw}.
\]
The expectation is nonnegative, and the weight of the right side in absolute value is bounded by §2. In particular, writing \(\kappa(k)=1/(k-1)\), its average over the old primitive frequencies is at most
\[
 n^{o(1)}N_t^4 n^{-12}
 \left(\frac{nM^\varepsilon}{N_t}\right)^{\kappa(k)} .
\]
Compared to the old *untwisted* primitive lower at the same cell, this is a factor
\[
 n^{-\Delta+o(1)},\qquad
 \Delta=(\eta-C_0\varepsilon)\kappa(k)-4\theta .
\]
Here \(\rho_t=n^{-o(1)}\) as before. Choose the constants so that \(\Delta>0\), for instance \(C_0\varepsilon\le \eta/4\) and \(4\theta<\eta\kappa(k)/2\). This proves that the old lower does **not** hold unchanged for a generic such edge twist, and does not assert any signed lower for the twisted matrices.

There is a quantitative consequence without making a gauge assumption. Let \(W\subseteq V\) be the span of the exact squareclasses of all actual four-edge holonomies supporting this old matrix. Every \(\psi\) annihilating \(W\) leaves the untwisted fourth trace *exactly* unchanged for every old primitive frequency, whether or not it acts as a vertex gauge on larger cycles. Since all other fourth traces are nonnegative, the fraction \(2^{-\dim W}\) of such characters is at most \(n^{-\Delta+o(1)}\). Thus
\[
 \dim_{\mathbf F_2} W\ \ge\ (\Delta-o(1))\log_2 n .
\]
In particular at most that power-small fraction of all exact squareclass characters can be represented as row/column unitary gauges on this actual weighted phase matrix. This diagnoses a real source of edge-phase freedom; it does not express the old literal \(Q\) as a character of those squareclasses.

[Regression](../experiments/check_support_rainbow_many_source_squareclass.js) uses the four actual upper source pairs from the rough-prime fixture, checks their squarefree disjoint \(b\)-branch specializations across 200 integer values of \(a\), and independently exhibits three independent numerical squareclasses after imposing three relative equality constants at a real reference pair. This is only an algebraic regression; the height count and the trace interpolation prove the uniform result.
