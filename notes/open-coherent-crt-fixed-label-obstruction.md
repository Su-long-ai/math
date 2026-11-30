# Many genuine coherent open paths with one fixed level, label triple and outer block

This is a counterexample to a **pointwise** budget, not to the averaged mixed estimate in [the coherent-third-modulus inverse](coherent-third-modulus-crt-path.md) or to the fifth-power energy target. For any fixed \(0<\delta<1/4\), put \(a=b=1/2+\delta/8\), and choose a fixed sufficiently small \(\kappa>0\). There are arbitrarily large actual \(A\subset[1,M]\) with \(n=|A|\asymp\sqrt M\), inert primes \(p\asymp n^a,\ q\asymp n^b,\ m\asymp n^\kappa\), a single fixed nonzero cubic level \(d\), and **one fixed actual outer block** at that level, with the following properties:

* It has \(\gg n/q\) actual inner paths which are mutually endpoint-disjoint, satisfying the coherent open conditions with the **same** \((d,p,q,m)\) and outer block. They are in one \(pq\)-injective input, light in every \(p,q,m\) root row, with every root a unit at all three primes. Both \(m\)-columns within each actual block are distinct.
* The \(p\)-lengths on the inner block have exact valuation one and are \(q,m\)-units; the top \(qm\)-contact has exact valuation one at \(q,m\) and is a \(p\)-unit; the bottom crossed gap has exact valuation one at \(m\) and is a \(p,q\)-unit. The outer two crossed \(m\)-lengths have exact valuation one and are \(p,q\)-units. In particular the common \(d\) is a \(q\)-unit, and the actual \(R\ne R'\) (indeed \(v_q(R)=1,\ v_q(R')=0\)). Every actual cross-length within either block is \(\asymp M\). The level here has \(v_p(d)=3,\ v_m(d)=1\).
* Every actual eight-root comparison obeys the [complete public predicate](exact-cubic-cut-and-complement.md), including the distinguished triple's cube not having an integer root in \([1,M]\). The count \(\gg n/q\) exceeds \(n/(p m^2)\) by \(\asymp m^2\) at the balanced scales. The latter would be the naive target pointwise budget after fixing the whole outer block for the coherent normalization. This does not preclude an averaged bound. Also the inner blocks lie on a known exact affine-line stratum, which can separately be removed from the unmarked eighth moment.

## 1. A tangent secant with only a quadratic denominator

Use signs \(\epsilon=(+,+,-,-)\). For inert prime \(m>5\) set
\[
 r=m+1,\quad s=2m+1,\quad V=(r,s,r,s),\quad \Delta=(s^2,-r^2,-s^2,r^2),\quad A_0(t)=tV+\Delta .
\]
The sum of the signed cubes of \(A_0(t)\) is identically \(d_0=2(s^6-r^6)>0\). To obtain an outer point of this same cubic level with a different ordinary defect and suitable congruences, set
\[
 D_e=\bigl\lfloor 10m^2/(7s)\bigr\rfloor,\quad e=-m^2/D_e,\quad w_1=r,\quad w_2=s+e,
\]
\[
 T_0=\frac{4rs(sw_1-rw_2)}{s^6-r^6},\quad D_1=r^4 T_0,\quad D_2=-s^4 T_0,\quad
 W=(w_1,w_2,w_1,w_2),\quad Z=(D_1,D_2,-D_1,-D_2)/2.
\]
For \(m\) large, \(0<D_e<m\), \(w_2/s\to3/10\). Write \(v(t)=tW+Z\), \(C(t)=\sum\epsilon_i v_i(t)^3\), \(Q(t)=\sum\epsilon_i A_{0i}(t)v_i(t)^2\). The tangent relation \(\sum\epsilon_i A_{0i}(t)^2v_i(t)=0\) holds identically: the constant and linear terms vanish by \(s^4D_1+r^4D_2=0\) and the opposite signs in \(Z\), and the quadratic term is \(r^2D_1+s^2D_2+4rs(sw_1-rw_2)=0\). Consequently
\[
 O(t)=A_0(t)+\lambda(t)v(t),\qquad \lambda(t)=-3Q(t)/C(t),
\]
has exactly the same signed cube sum \(d_0\) whenever defined. Indeed the cubic in the tangent displacement has terms \(3Q(t)u^2+C(t)u^3\), so cancellation is exact, not modular. Direct symmetric expansion gives
\[
\begin{split}
 C(t)&=3(w_1^2D_1+w_2^2D_2)t^2+(D_1^3+D_2^3)/4,\\
 Q(t)&=2(rw_1D_1+sw_2D_2+s^2w_1^2-r^2w_2^2)t^2+(s^2D_1^2-r^2D_2^2)/2 .
\end{split}
\tag{1}
\]
Thus the denominator degree is two and the coordinate numerator degrees are at most three, a substantive difference from a generic rational tangent parametrization.

Write \(O(t)=(R_t t+A_t,S_t t+B_t,R_t t-A_t,S_t t-B_t)\) where
\(R_t=r+\lambda w_1,\ S_t=s+\lambda w_2,\ A_t=s^2+\lambda D_1/2,\ B_t=-r^2+\lambda D_2/2\).
For \(m\) large and \(t/m\in[C_0,C_0+1+o(1)]\) with fixed \(C_0\) sufficiently large, the rescaled coefficients are as close as desired to their limits obtained first as \(m\to\infty\), then \(t/m\to\infty\):
\[
 \lambda_\infty=65/68,\qquad
 (R_t/m,S_t/m,A_t/m^2,B_t/m^2)
 \longrightarrow (133/68,\ 175/68,\ 625/153,\ -361/153).
 \tag{2}
\]
For verification, in the normalized template \(r=1,s=2,w_1=1,w_2=3/5\) the limits of \(m^2T_0,D_1/m^2,D_2/m^2\) are \(8/45,8/45,-128/45\); insert these in the leading coefficients of (1). The denominator leading coefficient is nonzero. In particular all four outer roots are positive with pairwise distances \(\asymp m^2\) at the selected \(t\). Their ordinary defect differs from the inner \(2(s^2-r^2)\), since \(A_t+B_t\) is close to \((88/51)m^2\) rather than \(3m^2\) before the factor two. Their square defect is nonzero by \(133\cdot625-175\cdot361=19950\ne0\). Their two corresponding fixed-pair differences \(2A_t,2B_t\) differ from each of the inner fixed-pair differences \(2s^2,-2r^2\). The two other outer cross differences exceed those in absolute value by choosing \(C_0\) large.

## 2. Choose primes, clear denominators and preserve the three contacts

Take a large integer \(N\), \(M=N^2\), and choose inert primes \(m\asymp N^\kappa,\ p\asymp N^a\). All coefficients of the rational functions just displayed have height a fixed power of \(m\). Take \(\kappa\) small enough that \(p\) exceeds the polynomial-height finite list of all nonzero numerators and denominators needed below (including the leading coefficients). Also take \(\kappa\) so that \(3a+C_*\kappa<2\), where \(C_*\) is a fixed sufficiently large height exponent for this construction. This is possible since \(a<3/5\); \(\kappa\) can also obey \(\kappa<3\delta/16\).

Choose \(t_0=T+1/p\) with \(T\) an integer in \([C_0 m,(C_0+1)m]\) so that \(t_0\equiv2\pmod m\) as a rational \(m\)-unit. Write \(O=O(t_0)\). The required \(p\)-adic normalization follows directly from the degrees. Clear \(m\)-height coefficient denominators in the coordinate expressions \(N_i(t)/D(t)\), with one denominator \(D(t)\) of degree exactly two. At \(t_0=u/p\) with \(u=pT+1\), use \(p^3N_i(u/p)\) over \(p\cdot p^2D(u/p)\). The integer \(p^2D(u/p)\) and each \(p^3N_i(u/p)\) are units modulo \(p\) from their leading terms. Their leading ratio is a \(p\)-unit, and the two distinct leading slope ratios \(r+\lambda_\infty(m)w_1,\ s+\lambda_\infty(m)w_2\) remain distinct modulo \(p\); here \(\lambda_\infty(m)\) is the leading-coefficient ratio in (1) for the actual \(m\), not its limiting constant in (2). Thus the least common denominator \(K_0\) of all four outer coordinates has exact \(p\)-adic valuation one and is \(O(p^3 m^{C_*-2})\), after choosing \(C_*\) larger if necessary.

For the \(m\)-valuation, put \(S_6=s^6-r^6\), which has \(v_m(S_6)=1\), since \(s-r=m\) and \(r\equiv s\equiv1\pmod m\). We have \(v_m(e)=2\), \(T_0=-4r^2se/S_6\), \(v_m(D_i)=1\). Divide the quadratic coefficients of \(Q,C\) by \(e\) in (1). They are \(4r^2s\) and \(12r^2s\) modulo \(m\), respectively: insert \(w_2=s+e\) and note \(e/S_6\equiv0\bmod m\). Their constant terms have valuations at least three and four, respectively, from
\[
 Q(0)=-T_0^2 r^2s^2 S_6/2,\qquad
 C(0)=T_0^3(r^{12}-s^{12})/4 .
\]
Since \(t_0\) is an \(m\)-unit, \(\lambda(t_0)\equiv-1\bmod m\), all four \(O_i\) are \(m\)-integral and \(O\equiv\Delta\bmod m\). Both crossed outer gaps are of valuation exactly one: their \(t_0\)-coefficients up to sign are \((r-s)(1+\lambda)-\lambda e\), divisible by \(m^2\), and the constant is \(s^2-r^2+\lambda(D_1+D_2)/2\), of valuation one since \(D_1+D_2=T_0(r^4-s^4)\) has valuation at least two. In particular \(K_0\) is an \(m\)-unit.

Next choose inert \(q\asymp N^b\), different from \(p,m\), avoiding the denominator \(K_0\) and the numerators of the relevant nonzero rational expressions. These include the four \(O_i\), their six pair differences, \(S_6\), \(r,s\), the three numbers
\[
 b_{\rm top}=r^2+rs+s^2,\quad b_+=s^2+rs-r^2,\quad b_-=r^2+rs-s^2,
\]
their pairwise differences, and all \(O_i-b_{\rm top},O_i-b_+,O_i-b_-\). The latter are nonzero by taking \(C_0\) large in (2); the three numbers are distinct and nonzero already. All these expressions have polynomial height in \(N\); the finitely many expressions forbid only \(O(1)\) primes of this scale by the elementary count of large prime factors. The fixed residue-class prime number theorem supplies the inert primes at the prescribed polynomial scales. Choosing \(q\) after excluding these finitely many values is consistent with independent arithmetic labels and imposes no linkage to \(d\).

Take an integer multiple \(K\) of \(K_0\) with \(K\asymp c_0 N^2/m^2\), for a fixed sufficiently small \(c_0>0\), such that the multiplier is a unit at \(p,q,m\). This is possible since \(p^3m^{C_*}\ll N^2\) by a fixed power, and among four consecutive multiplier possibilities at most three are forbidden. Thus \(v_p(K)=1\) and \(K\) is a \(q,m\)-unit. The fixed **actual** outer is \(K O\) at exact level \(d=K^3d_0\), with the crossed \(m\)-matchings \((1,4),(2,3)\). These two gaps are \(p\)-units by the distinct leading slope residues, and \(q\)-units by construction; all four outer roots are units at each of \(p,q,m\).

For the inner use \((a_t,b_t;c_t,d_t)=tV+K\Delta\), on integers
\[
 C_2Km\le t\le(C_2+1)Km,\qquad
 t\equiv K(r+s)\pmod q,\qquad
 t\equiv3K\pmod m,\qquad p\nmid t,
\]
where \(C_2\) is a sufficiently large fixed constant distinct from \(C_0\); remove also \(t\equiv K(r+s)\bmod q^2\). The notation \(d_t\) here is a root, not the fixed common subtotal \(d\). All eight actual roots lie in \([1,N^2]\) by the choice of \(c_0\), and the inner and outer roots are positive and separated within each block on the macroscopic scale \(Km^2\).

The true \(p\)-gaps are \(a_t-c_t=2Ks^2,\ b_t-d_t=-2Kr^2\), of exact \(p\)-valuation one and \(q,m\)-units. The true crossed gaps are
\[
 a_t-d_t=m(K(r+s)-t),\qquad b_t-c_t=m(K(r+s)+t).
\]
They are \(p\)-units, both have exact \(m\)-valuation one from \(t\equiv3K\bmod m\) and \(r+s\equiv2\bmod m\), and the first has \(q\)-valuation one while the second is a \(q\)-unit. Thus the path is open on \(q\). The \(p\)-row labels are \(rt,st\), distinct and nonzero. The \(m\)-column labels are \(4K,2K\), distinct and nonzero (outer columns \(K,-K\)). The \(q\)-row labels on the inner are \(Kb_{\rm top},Kb_+,Kb_-\), with only the two top roles sharing a residue; none occur as a \(q\)-residue of the outer roots. The common subtotal \(d=2K^3(s^6-r^6)\) is exact, with valuations \((3,0,1)\) at \((p,q,m)\). The true resultants differ as the inner one has \(v_q=1\) and the outer \(v_q=0\); the inner also has \(v_p=2,v_m=2\).

## 3. Light sampling and the complete public predicate

Orient the actual whole equality with positive roots \((a_t,b_t,KO_3,KO_4)\) and negative roots \((c_t,d_t,KO_1,KO_2)\). First remove finitely many parameters for repetitions and ordinary or square pair comparisons. The whole ordinary defect is the difference of the two already unequal ordinary defects. For the pair comparisons, if both chosen pairs involve only fixed outer roots, the ordinary and square defects are nonzero by (2). If both involve two inner roots, their ordinary difference is \(2K(s^2-r^2)\) and their square difference is a nonzero linear polynomial (\(rs^2-sr^2\ne0\)). When the numbers of moving slots differ, positive leading coefficients distinguish their corresponding polynomials (using \(r,s\), or \(r^2,s^2\)). If both pairs use one moving slot, unequal slope roles already distinguish them. For equal slope roles, equality of ordinary sums would require an outer gap equal to one of the inner fixed signed gaps, which was excluded in §1. Equality of squared sums has a nonzero linear coefficient from the opposing nonzero offsets of the moving roots. Thus no required inequality is a polynomial identity.

The remaining forbidden distinguished triple is a true integer issue. Let \(G(t)=a_t^3+b_t^3+(KO_3)^3\). The plane curve \(z^3=G(t)\) is absolutely irreducible: over \(\mathbb C(t)\) a reducible monic cubic \(z^3-G\) would have a root, making \(G\) a cube of a polynomial; here \(G'\) is a positive sum of squares of two nonproportional real affine linear forms, hence a quadratic with distinct complex roots, not the derivative of the cube of an affine form. [Bombieri–Pila, Theorem 5](https://people.maths.ox.ac.uk/pila/Ovals.pdf) bounds its integer pairs in the \(O(M)\) square by \(O_\eta(M^{1/3+\eta})\), uniformly in its coefficients. This controls an external \(z\in[1,M]\), not merely one in the input.

Before these losses the parameter count is \(\asymp N^{2-b-2\kappa}\), from the interval length \(\asymp N^2/m\) and period \(qm\). The losses from \(p\)-zero or deeper \(q\)-contacts have negligible proportion, and \(M^{1/3+\eta}=o(N^{2-b-2\kappa})\) for small \(\eta,\kappa\). Choose \(\lfloor c_1 N/q\rfloor\) surviving parameters greedily with disjoint actual roots and distinct \(pq\)-cells. Within one path the cells are different by its \(p,q\) pattern. Every chosen parameter only forbids \(O(1)\) other parameter residues modulo \(p\), since the three \(q\)-row labels are fixed and the roles have unit slopes \(r,s\) modulo \(p\). Their fraction remains \(O(N/(pq))=o(1)\) throughout; endpoints in the outer are in disjoint \(q\)-rows. This proves the selection count. The resulting set has \(O(1)\) chosen inner roots per \(p\)-row, at most \(O(N/q)\) per \(q\)-row, and at most \(O(N/q)=o(N/m)\) per \(m\)-row.

Finally pad by the roots from \([1,N]\) avoiding the finitely selected \(pq\)-cells and the zero classes of \(p,q,m\). Since \(pq>N\) for large \(N\), each old cell deletes at most one of these \(N\) roots and the new cells are mutually distinct. The padding has \(N-o(N)\) roots, and contributes \(O(1+N/p),O(1+N/q),O(1+N/m)\) to the corresponding row caps. Hence the full actual \(A\) has \(n\asymp N\), all the light bounds (even constant times their typical loads), and keeps every certified actual comparison. Neither the padding nor the witness asserts high energy. The affine nature and \(p^3\)-divisible level are explicit limitations of this pointwise obstruction.

[Deterministic exact checks](../experiments/open_coherent_crt_fixed_label_checks.py) verify the limiting rational constants, tangent identity, integer and prime-depth constraints, and 24 disjoint full-public paths at one exact common level for each of three sample moduli. The asymptotic scale proof is independent of these samples.
