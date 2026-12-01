# Actual eighth moments of a sparse composite score-prefix family

Let \(P\) be a fixed integral cubic with leading coefficient nonzero, and \(A\subset[1,M]\cap\mathbb Z\) of size \(n\). Write \(E_8(C)=\int_0^1|\sum_{x\in C}w_x e(\alpha P(x))|^8d\alpha\), with arbitrary \(|w_x|\le1\). Let \(D\ge2\), \(D=M^{o(1)}\), and suppose the actual scores occupy at most \(D^{j\gamma}\) residues modulo \(D^j\) at the integer depths used below. This is implied by, but does **not require**, at most \(D^\gamma\) children per node. Constants \(M^{o(1)}\) here and below mean bounds \(O_{P,\eta}(M^\eta)\) along any such subpower-base family for \(M\) sufficiently large. If an extra factor \(K=M^{o(1)}\) is allowed in the residue count, all conclusions stay the same. Trivial bounded \(M\) can always be absorbed.

1. If \(P'\) has two distinct geometric roots and \(0<\gamma\le1/3\), then at critical height \(M\asymp n^2\), \(E_8(A)\ll M^\eta n^5\). This is the *original full-circle* bound for this family; it is not a root-count claim.
2. For **every** integral cubic (including a shifted pure cube) the same conclusion holds for \(0<\gamma\le1/4\). For an arbitrary cubic when \(\gamma=1/3\), we get \(E_8(A)\ll M^\eta(n^4+M^{3/2}n^{5/2})\), in particular \(n^{11/2+o(1)}\) at critical height, and fifth scale already when \(n\ge M^{3/5}\).
3. The assumptions can be read exclusively on integer moduli with \(2M\le D^j\le C_P D M^3\). No information at an independently chosen single-prime precision is assumed. The conclusions also apply to any subinput satisfying the hypotheses at its own parameters. When score supports at the tested depths are smaller than the stated envelope, keep their actual cardinalities in the proof.

**Local inverse with arbitrary bad reduction.** For an integer polynomial \(f\in\mathbb Z[T]\) of degree \(k\ge1\), fix a prime power \(p^e\). Among integer points \(x\) with \(p^e\mid f(x)\) and \(v_p(f'(x))\le t\), the possible classes mod \(p^{(e-t)_+}\) number at most \(k\). Indeed factor \(f=b\prod_i(T-\alpha_i)\) over \(\overline{\mathbb Q}_p\), extending \(v_p(p)=1\). Unless an actual value is zero, \(v_p(f'(x))\ge v_p(f(x))-\max_i v_p(x-\alpha_i)\), by the non-Archimedean triangle inequality applied to the derivative product rule. Hence some \(\alpha_i\) lies within the ball of required radius; points near each one have one common ordinary residue by the same inequality. Exact integer zeros already coincide with a root. For \(e\le t\) the class is trivial. This does not assume \(p\nmid k\), distinct reductions of the roots, or a unit leading coefficient.

Remove at most two actual roots for which \(P'(x)=0\); their own eighth norm is \(O(1)\). Partition the rest by the integer \(G=\prod_{p\mid D}p^{v_p(P'(x))}\le C_P M^2\). The number of possibilities is \(M^{o(1)}\): for fixed \(s>0\) the Rankin majorant is \((C_PM^2)^s\prod_{p\mid D}(1-p^{-s})^{-1}\le M^{2s+o(1)}\); then choose \(s\) sufficiently small for the target loss. Fix one profile and take \(j=\lceil\log_D(2MG)\rceil\). Each occupied score \(y\bmod D^j\) accounts for at most \(3^{\omega(D)}\) ordinary root classes of pitch
\[
 U=\prod_{p\mid D}p^{(jv_p(D)-v_p(G))_+}\ge D^j/G\ge 2M,
\]
by applying the local inverse to \(P(T)-y\) at every factor and CRT. Each such class has at most one root in the interval. The whole profile, and in particular any subrow of size \(m\), has
\[
 m\ll M^{o(1)}(MG)^\gamma. \tag{1}
\]

**Actual ordinary root rows.** For \(P'\) separable, choose a fixed nonzero integer \(B\) in the ideal \((P',P'')\subset\mathbb Z[T]\), possible after clearing denominators in Bézout over the rationals. At a prime \(p^t\parallel G\) with \(t>v_p(B)\), any root of \(P'(x)\equiv0\pmod{p^t}\) has \(v_p(P''(x))\le v_p(B)\). The local inverse gives at most two root residues of pitch \(p^{(t-v_p(B))_+}\); if \(t\le v_p(B)\), just take pitch one. Their CRT products give at most \(2^{\omega(D)}\) root rows of common pitch \(R\ge G/|B|\). For \(P'\) a repeated-root quadratic, write \(P'=c(a_1T+b_1)^2\) with primitive coprime integers \(a_1,b_1\) and fixed nonzero integer \(c\) by Gauss' lemma. Divisibility \(G\mid P'(x)\) puts \(a_1x+b_1\) in the zero class modulo \(L=\prod p^{\lceil (v_p(G)-v_p(c))_+/2\rceil}\ge (G/|c|)^{1/2}\). Inverting the linear congruence supplies one nonempty ordinary root class of pitch \(R=L/(L,a_1)\gg_P G^{1/2}\).

**Paying the whole eighth.** For a nonempty actual row \(C\), \(m=|C|\), the previously proved [ordinary footprint inequality](ordinary-linear-footprint-global-eighth.md) gives
\[
 E_8(C)\ll M^\eta m^4 |C+C|\ll_P M^\eta m^4(1+M/R).
\]
When \(\gamma>0\) fixed, (1) gives \(G\gg M^{-1-o(1)}m^{1/\gamma}\). Equivalently, if \(R\gg_P G^\beta\) with \(\beta=1\) (separable) or \(1/2\) (general), this is at most
\[
 M^{o(1)}\bigl(m^4+M^{1+\beta}m^{4-\beta/\gamma}\bigr).
\]
At \(\gamma=1/3,\beta=1\) the second term is \(M^2m\); at \(\gamma=1/4,\beta=1/2\) it is \(M^{3/2}m^2\); at \(\gamma=1/3,\beta=1/2\) it is \(M^{3/2}m^{5/2}\). Use the appropriate endpoint whenever the assumption is stronger than required. Sum the eighth **norms** by Minkowski: with only \(M^{o(1)}\) rows and \(m\le n\), this costs only another \(M^{o(1)}\) after raising to eight. For \(\gamma=0\), the hypotheses are stronger than at these positive endpoints. No estimate is claimed for a union of exponentially many input carriers.

At \(\gamma=1/3\) the single-base composite root-count bound \(n\ll M^{1/3+o(1)}\) itself is false for a cube. See the [genuine counterexample](adaptive-prime-prefix-trees-and-crt.md), and the [stronger wide-footprint example and shape-dependent improvements](composite-affine-cube-profile-barrier.md). The latter explains why neither cardinality nor an ordinary-footprint argument alone can settle the middle repeated-root profiles. No general scalar excess is known to force the modular hypotheses above.
