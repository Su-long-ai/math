# The literal B04 graph voltage can be used in the same weighted C08 collision

This is a **replacement label theorem**, not an assertion that CP21 graph voltage equals CP44 chord-recut voltage. The [actual independent-center fixture](support-c08-independent-center-fricke-bridge.md) proves that they differ, even in the same boundary fibre. Yet the **literal graph** voltage together with the **same original** B09 character still has the two finite inverse statements that the edge-uniform placement uses. The joint C08 partition and C04 matching argument can consequently be rebuilt with the actual graph voltage and no weight changes. The edge-concentrated total remains open.

Use the original C02/C08 fixed first-prime, fixed exact nonzero \(t_0\) carrier and its literal port sources \(c=(x,y)\), target \(d=(a,v)\), \(j=x-y\), \(q=a-v\), \(G=f(x)-f(y)\), \(D=f(a)-f(v)\), with \(f(X)=X^3+\kappa X\). The letter \(q\) denotes a gap, not another prime. The graphical orientation of the C02 role switch keeps literal endpoints \(x,a\), with vertex order \((D_{\rm v},C_{\rm v},A_{\rm v},B_{\rm v})=(x,a,v,y)\) as in [CP21](https://github.com/Su-long-ai/math/blob/research/c02-projected-fiber-energy/checkpoints/c02-multilevel-b04-voltage.md) and [genuine port provenance](https://github.com/Su-long-ai/math/blob/research/c02-projected-fiber-energy/checkpoints/c02-fixed-crossed-edge-two-port-provenance.md). Up to the fixed overall normalization of B04 its voltage is
\[
  W_{\rm gr}(c,d)=\frac{(a-x)(G-D)}{j-q}.
\]
[CP44](https://github.com/Su-long-ai/math/blob/research/c02-projected-fiber-energy/checkpoints/c02-genuine-multilevel-voltage-projector-audit.md) keeps the same atoms but uses the different chord-recut voltage \(q(G-D)/(j-q)\). All formulae below use \(W_{\rm gr}\). The character label remains exactly the C07/B09 physical quotient
\[
 \theta(c,d)=\frac{(f(a)-f(x))[j^2R(a,v)-Gq]}
 {jG[(a-x)R(v,y)-(v-y)R(a,x)]},
 \qquad R(u,v)=u^2+uv+v^2+\kappa.
\]

## 1. All-boundary graph-voltage plus one-character port fibre, uniform ≤20

Work over one active residue field at \(p>3\) with nonzero source gap and source score; keep the usual nonzero target gap, graph/source boundary separation, \(j-q\ne0\), and nonzero quotient/denominator flags. A prescribed nonzero graph voltage and nonzero phase have at most 20 possible target chord residues, *even without giving its boundary*. A zero graph voltage is absent on the chart where the crossed level is a unit (the old chord-recut voltage would be zero on the same excluded crossed-level sector). This lemma does not use a prime-pool refinement.

Normalize by dividing all roots by \(j\), so the source is \((X,X-1)\), its normalized score \(g_0\ne0\), and normalized \(\kappa\) is \(K\). Let \(A\) be the normalized target boundary and \(u\) the target gap in this paragraph. The graph voltage \(z=W_{\rm gr}/j^3\) and quotient phase \(T\ne0\) become
\[
 (A-X)(g_0-D(A,u))=z(1-u),\qquad
 D(A,u)=u(3A^2-3Au+u^2+K),
\]
\[
 \frac{[P_K(A)-P_K(X)][Q_K(A,A-u)-g_0u]}
 {g_0[(A-X)Q_K(A-u,X-1)-(A-u-X+1)Q_K(A,X)]}=T
\]
with \(P_K(I)=I^3+KI,\ Q_K(I,J)=I^2+IJ+J^2+K\). The voltage equation has total degree 4 and the cleared phase equation degree at most 5.

For \(z\ne0\), no non-vertical common component exists. Indeed, at \(u=\infty\) put \(A=u b\) and divide the voltage polynomial by \(u^4\). The leading polynomial is \(-b(3b^2-3b+1)\), with three simple distinct roots in the algebraic closure in characteristic \(>3\); Hensel gives the three possible branches. At \(b=0\), \(A-X=z u^{-2}+O(u^{-3})\) from the voltage equation. If \(3X^2+K\ne0\), the phase numerator stays \(O(1)\), while the denominator has nonzero leading term \(g_0(3X^2+K)u\); the phase tends to zero. If \(3X^2+K=0\), the numerator is \(O(u^{-2})\) and the denominator has leading constant \(g_0 z\ne0\) (its first term uses \((A-X)Q_K(A-u,X-1)\sim z\)); it still tends to zero.

At either nonzero root \(b=c\) of \(3c^2-3c+1=0\), \(c\ne1\), \(A\sim cu\), and the voltage equation gives \(D(A,u)=O(1)\). Therefore \(Q_K(A,A-u)=O(u^{-1})\). The phase numerator has nonzero leading term \(-g_0 c^3u^4\), while its denominator has leading term
\[
  g_0\bigl(c(c-1)^2-(c-1)c^2\bigr)u^3
  =-g_0c(c-1)u^3.
\]
The phase has a pole, again not the prescribed constant \(T\). No live vertical component can survive at \(u\ne0,1\), since the voltage equation has genuinely nonzero cubic leading \(A\)-coefficient \(-3u\) for each such fixed \(u\). Values \(u=0,1\) are already off the chart. This proves the bounded fibre by Bézout, with at most \(4\cdot5=20\) live residue target chords. The old exact-\(t_0\) provenance restores their complementary genuine chords with \(M^{o(1)}\) multiplicity.

## 2. Rebuild CP18/CP40 on these same graph words

Run the [C08 CP18 positive word assembly](https://github.com/Su-long-ai/math/blob/research/c08-closure-verifier/checkpoints/c08-joint-voltage-character-collision-energy.md) **before** selecting a chord-voltage class. Every word in that very same positive graph-supported family has a deterministic value \(H_{\rm gr}=\sum_e\epsilon_e W_{\rm gr}(e)\bmod p\), and the original multiplicative \(\nu\) is untouched. Applying Cauchy or additive \(\times\) multiplicative Plancherel to this new pair still gives the lower \(\Theta^2/[p(p-1)]\) from the same \(\Theta\). No new character, extra independent prime, or \(p\)-sized loss occurs. This is a re-partition of the original positive law; a previously selected CP44 voltage sector is **not** automatically a selected sector here.

For a two-port walk \(W=(s-r-u)\), let \(\ell_{\rm gr}(W)=(W_{{\rm gr},2}-W_{{\rm gr},1},\theta_2/\theta_1)\). Fix a physical covariance edge \((r,s)\) and this half-label. Then its other true port label is fixed; by §1 and fixed-\(t_0\) provenance there are only \(M^{o(1)}\) other edges \((r,u)\). The reverse degree is the same. The bounded matching-cover proof of [C04 CP40](https://github.com/Su-long-ai/math/blob/53be4331/notes/c04-half-label-walk-matching-cover.md) therefore applies unchanged: for original \(m_r=1/N_{g(r)}\), edge weights \(m_rm_s\), joint walk weights \(m_r^2m_sm_u\),
\[
 \bar\mu_{\rm gr}(\ell)\ll M^{o(1)}K_t,\qquad
 \sum_\ell\bar\mu_{\rm gr}(\ell)^2\ll M^{o(1)}K_t\mathcal P_t.
\]
Here \(K_t=\sum_{(r,s)}(m_rm_s)^2\) and \(\mathcal P_t\) is the same genuine retained walk mass. The boundary-forgotten two-port Young argument then has the same edge-uniform gain. All old \(n^{-4}\) and genuine downstream scalar normalization factors remain exactly where they were. If \(K_t/\mathcal P_t\) is larger than \(p^{-1+o(1)}\), the graph change alone has not paid that deficit.

A genuine *fixed graph voltage* subfamily can now use [C06's physical fixed-H path cut](https://github.com/Su-long-ai/math/blob/research/c06-counterexample-stress/checkpoints/c06-fixed-h-book-private-rooted-dichotomy.md) with exactly this additive coordinate, without a path-vertex change. The C06 higher-jet vs fixed individual level obstruction still applies: one should not infer that exact varying \(t_e\)'s are fixed by this genuine graph label.

## 3. Fixed center, fixed two true target-boundary roots, fixed graph half-label

There is also a constant local graph replacement for the fixed-center CP44 two-port geometry on one fixed positive-density first-prime bank. Assume \(p\equiv2\bmod 3\) and
\[
  g(U)=U^3+2U^2-U-3
\]
has no root mod \(p\). Retain the ordinary signed separation flags stated below.

For one fixed source \(c=(x,y)\) and one fixed target boundary \(a\), let the other target root vary with gap \(q=a-v\). Write \(A=a-x,\ d=j-a,\ s=q-j\). Then
\[
 W_{\rm gr}=A\{s^2+3d\,s+3j^2-6aj+3a^2+\kappa\}+\frac C s,\qquad
 C=3j A^2(a+y).
\]
On the proper live chart \(A,C,G,R(a,x)\ne0\), the pole pattern is \(2[\infty]+[j]\). In particular \(a+y\ne0\bmod p\) is a signed-separation flag, not merely positivity over \(\mathbb Q\). The physical \(\theta(q)\) has degree at most two; compare its actual values at the two voltage poles:
\[
  \theta(\infty)=jR(a,x)/G,\qquad
  \theta(j)=-A R(a,x)/G,\qquad
  \theta(j)/\theta(\infty)=-A/j.
\]
Thus it is not constant if \(a\ne y\bmod p\), which is forced when the admitted actual boundary and source endpoints are distinct and globally score-injective. The pair graph label is birational onto its image: the map degrees 3 and \(1\) or 2 are coprime. Evaluating the rational phase at the voltage pole is just a formal comparison of rational functions; no forbidden physical \(q=j\) edge is inserted.

For two ports of the same real center, \(c_i=(x,y_i)\), with their respective fixed target boundary roots \(a_i\), suppose their curves are translates by a proposed absolute graph half-label \((Z_{\rm gr},Q)\). The unique birational reparametrization is defined over the base finite field and sends both poles to the poles of the same multiplicities, so
\[
 q_2-j_2=\lambda(q_1-j_1),\quad
 A_2\lambda^2=A_1,\quad d_2=\lambda d_1,\quad C_2=\lambda C_1 .
\]
Comparison of the two phase-value ratios also gives \(A_2/j_2=A_1/j_1\), so \(j_2=j_1/\lambda^2\). Using \(a_i+y_i=x-d_i\) reduces these conditions to
\[
 x+d_1=\lambda^2 x+\lambda^3d_1,\qquad
 x-\lambda d_1=\lambda^7(x-d_1).
\]
If \(x=0\) then \(d_1\ne0\) by the live finite pole, and the first equation gives \(\lambda^3=1\), hence \(\lambda=1\). For \(x\ne0,\lambda\ne1\), the first equation gives \(d_1/x=-(\lambda+1)/(\lambda^2+\lambda+1)\); the denominator is a unit since \(p\equiv2\bmod3\). The second equation becomes
\[
 \lambda^7(\lambda^2+2\lambda+2)-(2\lambda^2+2\lambda+1)=0 .
\]
The left factors as
\[
 (\lambda-1)(\lambda^2+\lambda+1)\lambda^3
 \bigl[(\lambda+\lambda^{-1})^3+2(\lambda+\lambda^{-1})^2
                  -(\lambda+\lambda^{-1})-3\bigr].
\]
Both nontrivial factors are excluded by the prescribed bank. Finally \(\lambda=1\) gives \(j_1=j_2,\ a_1=a_2\), not both distinct actual ports of the fixed physical center on the admitted clean support. Thus two distinct live port charts do not have a common translated component. Bounded-degree intersection gives constant residue-gap choices at each fixed signed half-label and fixed true center and boundary pair; exact \(t_0\) provenance again contributes only \(M^{o(1)}\). For example the combined affine-plane rational parametrization has degree at most 5, hence at most \(25\cdot 9\) gap pairs by Bézout plus degree-3 voltage preimages. This local conclusion needs the stated chart and distinct actual roles; it is not an assertion of a glued joint half-label between arbitrary independent centers.

## 4. Compatibility of the extra prime test, and what is still missing

The irreducible integer cubic \(g\) has discriminant \(-31\), so its splitting field has group \(S_3\) with unique nontrivial abelian subfield \(\mathbb Q(\sqrt{-31})\). The latter ramifies at 31, while \(\mathbb Q(\zeta_{348})\) does not. The two Galois fields are therefore disjoint. In the compositum, impose a 3-cycle for the first component and the residue class \(263\bmod348\) for the second. The usual [Chebotarev counting asymptotic, e.g. Lagarias–Odlyzko (1.1)](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf#page=2) gives a **fixed positive fraction** of all primes in every dyadic band at sufficiently large scale. This retains the earlier [C07 first-prime refinement](https://github.com/Su-long-ai/math/commit/3e24db2a15b68ffc67b07094eaa7d17e3d9f9c59), including \(p\equiv 11\bmod12\); \(p=1307\) is one small numerical instance. The stronger fixed-center §3 conclusion can be used only with a first-prime supplier checked to allow choosing a fixed positive-density bank **before** extraction. §1 and the graph matching-cover §2 do not need this further test. No claim is made about selecting a bank after a single original \(p\) has already been frozen.

This establishes that the all-boundary inverse theorem and the edge-uniform graph projector **can genuinely coexist with graph-path geometry**, without an identification with CP44. It does not give new \(p^{-1}\) orthogonality across independent graph centers in the edge-concentrated branch, and does not prove that a graph fixed-\(H\) private theta fixes its individual crossed levels. Those are the next arithmetic tasks.

[Exact regression](../experiments/support_c08_graph_voltage_native_fibres.js) tests the literal graph quotient formulas, full one-port target fibres (including a source whose derivative vanishes), live fixed-center half-label fibres on the refined bank, the projective obstruction factorization, and a real 16-root \(p=1307\) distinct-centers fixture showing once again that the two choices of graph/chord voltage differ.
