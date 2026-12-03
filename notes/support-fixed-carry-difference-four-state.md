# Support — physical four-state estimate at each fixed exact carry difference

**PROVED** on a native prime with the second pair-score residue moment specified below. The unrestricted modular fourth summation, the positive same-level mass, the good-bank retention needed to apply the estimate to it, and the scalar eighth remain **OPEN**.

## The actual array

Let \(P\in\mathbb Z[X]\) be a fixed cubic and \(A\) its retained true root set of size \(n\) in a height-\(M\) interval. As in the positive first-prime array, work on the one-sign tail where the binary pair-score divisor argument applies; an excluded zero binary-score level is not included in the assertion. Fix a native first prime \(p\) and its arbitrary subset of retained ordered physical records \(e=(x,y,z,w)\), with \(p\mid t_e\), where
\[
 g_e=P(x)-P(y)=P(z)-P(w)\pmod p,\quad
 t_e=P(x)-P(y)-P(z)+P(w)\in\mathbb Z.
\]
Put \(U_e=(x,w),V_e=(y,z)\), \(T(U)=P(u_1)+P(u_2)\), and, as in A01's modular three-code, \(C_e=T(U_e)=T(V_e)\) modulo \(p\), \(A_e=\Phi(U_e)\), \(B_e=\Phi(V_e)\), where \(\Phi(u,v)=P'(u)+P'(v)-2c\) for \(P(X)=aX^3+bX^2+cX+d_0\). An origin shift of \(\Phi\) is irrelevant. The genuine first-prime weight is \(\omega_e=n^{-2}/N_{g_e}\), retaining the original full score-row size \(N_{g_e}\ge1\). Roles, original masks, and original labels only discard records, not duplicate them.

Let \(d_C=\#\{U\in A^2:T(U)\equiv C\pmod p\}\), \(D_2(p)=\sum_Cd_C^2\). No uniformity of the actual supports \(A_e,B_e\) is imposed. For every fixed signed **integer** \(d\), define
\[
 H_d(\tau,z)=
 \sum_{\substack{e,e':\ t_{e'}-t_e=d,\ C_{e'}-C_e=\tau\\
    -(A_{e'}-A_e)(B_{e'}-B_e)=z}}
 \omega_e\omega_{e'}\zeta_{e,e'},\qquad |\zeta_{e,e'}|\le1 .
\]
Only the last two constraints are modulo \(p\). In particular the theorem allows \(z=0\), arbitrary bounded pair phases, and \(d=0\); it does not count a freely chosen ratio when both potential increments vanish.

**Claim.** Uniformly in \(d\), \( \sum_{\tau,z}|H_d(\tau,z)|^2\ll_{P,\epsilon} M^\epsilon n^{-8}D_2(p)^3\). If the two participating states are restricted to dyadic rows \(N_{g_e}\asymp G,\ N_{g_{e'}}\asymp G'\), the bound gains \((GG')^{-2}\). Hence one prime with \(D_2(p)\ll M^{o(1)} n^2\) gives \(\sum_{\tau,z}|H_d|^2\ll_{P,\epsilon} M^\epsilon n^{-2}\). Unlike generic finite-field multiplicative-energy bounds, the proof needs the exact original carries; it uses no bound on the potential fibres or injection modulo \(p\).

## Proof

Write \(m_C(t)=\#\{e:C_e=C,\ t_e=t\}\). For fixed \(U\) and \(t\), the opposite pair has prescribed **integer** score \(T(V)=T(U)-t\). In the standard depressed chart \(X=3ax+b\),
\[
 F(X)=X^3+3(3ac-b^2)X
     =27a^2(P(x)-d_0)+9abc-2b^3 .
\]
On a one-sign tail where \(F(X)\) has a fixed nonzero sign, its binary sum is nonzero. From \(F(X)+F(Y)=(X+Y)(X^2-XY+Y^2+3(3ac-b^2))\), enumerate subpower-many signed divisors for \(X+Y\), then at most two ordered pairs for each recovered product \(XY\). In particular
\[
 \max_t m_C(t)\ll_{P,\epsilon} M^\epsilon d_C,\qquad
 \sum_t m_C(t)\le d_C^2.                                      \tag{1}
\]
The second inequality uses only that both actual pairs are on the same modular class \(C\). Opposite-side tail shifts do not require a new extra Fourier frequency: the common affine adjustment cancels in each original carry.

For a dyad \(d_C\asymp H\ge J\asymp d_D\), at a fixed ordered pair of classes \(C,D\),
\[
 \sum_t m_C(t)m_D(t+d)
 \ll M^\epsilon \min(HJ^2,H^2J)=M^\epsilon HJ^2.                \tag{2}
\]
Thus for the contribution of this particular \(C,D\), the sum over \(z\) of its absolute projected masses is at most \(M^\epsilon n^{-4}HJ^2\), before any Cauchy across different class pairs. Its squared \(\ell^2_z\) norm is at most \(M^\epsilon n^{-8}H^2J^4\), with \(\epsilon\) shrunk in (1). A restriction to row bands improves that square by \((GG')^{-2}\). If the two classes occur in the reverse order, swap shores and replace \(d\) by \(-d\); the estimate is unchanged.

Let \(L_H,L_J\) be the numbers of classes in the two dyads. For fixed \(\tau\) there are at most \(\min(L_H,L_J)\le L_H\) class pairs \(D-C=\tau\). Cauchy in that actual source index and summing all \(\tau\) give at most
\[
 M^\epsilon n^{-8}H^2J^4 L_H^2L_J
 \ll M^\epsilon n^{-8}D_2(p)^3(J/H)^2 .
\]
Indeed \(L_H\ll D_2(p)/H^2\), \(L_J\ll D_2(p)/J^2\). The triangle inequality in \(\ell^2_{\tau,z}\) over \(O(\log^2 n)\) size dyads costs only a subpower. This proves the claim. If an additional literal \(t\)-label is retained in the output norm, the fixed-\(C,D\) bound improves to \(M^\epsilon n^{-8}H^2 J^3\), since the square of the individual mixed multiplicity can be bounded by \(M^\epsilon HJ\) times itself before applying (2). No analogous summed-over-\(d\) bound is claimed.

## Typical bank and selection order

For a bank \(\mathcal P\) with \(|\mathcal P|=n^{2-o(1)}\), all \(p=n^{2-o(1)}\), in the critical polynomial-height regime \(M=n^{O(1)}\), one has
\[
 \sum_{p\in\mathcal P} D_2(p)\ll_{P,\epsilon}
 |\mathcal P|\,M^\epsilon n^2+O_P(n^4).
\]
Exactly equal integer pair scores contribute at most \(M^\epsilon n^2\) per \(p\), by the same divisor bound. Each nonzero polynomial-height score difference has only \(O_P(1)\) prime divisors in this range. Thus Markov makes \(D_2(p)\le M^\epsilon n^2\) typical (with independently shrunken exponents and the bank's subpower losses); the definition of bad primes can use the full root set before choosing the actual records. This is **not** an argument that a marked weighted lower survives deletion of the bad primes. One must be permitted to prescribe a typical subbank in the original high-band prime inverse or prove retention on the already selected primes. Similarly this argument does not change the small-prime regime.


### Prescribe the typical bank before the original A01 test

The source of the precise real orthogonality is [the original single-prime inverse, “One Parseval average, rather than another residue conditioning”](https://github.com/Su-long-ai/math/blob/main/notes/one-prime-ell2-heavy-mass-inverse.md), not the later modular three-code average. On its admissible band \(\lambda\ge n^{-\sigma},\ \sigma<1/5\), it first fixes one split giving a **common** real high set \(E'\) and then works pointwise in \(\alpha\in E'\) for every native usable prime. The original root/score deletion is typical by true-divisor counting. In particular the order can be: fix the split and \(E'\); intersect the bank with the independently predeclared \(D_2\)-typical set (both deletions are typical); then build the actual \(V_p\). No claim that typical deletion is free is needed after a coefficient or prime was individually selected by its carry. The smooth-feature cleanup is also per-prime pointwise, paid by the same fixed small prime-range constant.

For \(N\) remaining primes let \(V_p(\alpha)=\sum_{t\ne0} b_{p,t}e(\alpha t)\) be that actual real walk after its pointwise paid masks. If the high-band contribution is \(n^{5+\delta-o(1)}\), then its pointwise \(V_p\gg\lambda^4\) on the common \(E'\) gives
\[
 N^2\lambda^8 |E'|\ll \int_0^1\left|\sum_p V_p(\alpha)\right|^2d\alpha
       =\sum_{t\ne0}\left|\sum_p b_{p,t}\right|^2
       \ll \sum_{p,t}|b_{p,t}|^2\le \sum_{p,t} W_p(t)^2.       \tag{3}
\]
The middle inequality uses the bounded number of actual bank divisors of \(t\); \(b_{p,t}\) is the signed sum and \(W_p(t)\) its exact positive majorant on the same records. The high-band restriction is used only in the leftmost **lower** bound; the middle identity is ordinary full-circle Parseval. At fixed/subpower ratio this yields \(n^{1+\delta-o(1)}\) positive same-carry mass on a bank whose every prime satisfies the fixed-\(d\) estimate. It still provides no bound on its code-support loss. At polynomially small \(\lambda\) the same bank estimate for \(D_2\) includes \(\lambda^{-4}\), not a subpower.

The count in this note is also valid over \(\mathbb Z/m\mathbb Z\) for composite \(m\), since (1)–(2) and the uniqueness of \(D=C+\tau\) are unchanged. In the [padded independent two-prime inverse](support-padded-all-density-dual-prime-inverse.md), §§1, 5, prescribe \(D_2(m)\ll n^{2+o(1)}\lambda^{-4}\) on its \(m=pq\) labels before the true common-band lower bound, by the identical true-divisor average. The marked composite walks have weights \(\le n^{-2}/A_*\), where \(A_*=\lceil n^2/L\rceil\), \(L\asymp\lambda^4n^2/D\); both weights give an additional \(A_*^{-4}\) in the squared correlation. Thus at fixed/subpower ratio the count directly applies to the same doubly marked octuples. For polynomially small \(\lambda\) this crude \(D_2^3\) estimate combined with the padding costs at most \(\lambda^{-12}\lambda^{16}=\lambda^4\), up to subpowers: the squared projected fixed-\(d\) normalized bound is \(n^{-2+o(1)}\lambda^4\) per typical composite label with its **padded** weights, not a bound on the positive same-carry mass. This composite statement is a count, not an assertion of finite-field Mellin identities over a non-field.

## Exact Fourier interface, not Jensen

For single-state phases \(\eta_e\) of modulus at most one set
\[
 f_\alpha(C,A,B)=\sum_{e:(C_e,A_e,B_e)=(C,A,B)}
                    \omega_e\eta_e\,e(\alpha t_e).
\]
In the quadratic projected correlation of \(f_\alpha\) with its conjugate, ordered as \(\overline{f_\alpha(e)}f_\alpha(e')\), the \(d\)-th ordinary Fourier coefficient is precisely \(H_d\) with \(\zeta_{e,e'}=\bar\eta_e\eta_{e'}\). This coefficient is extracted by **full-circle** integer orthogonality before taking a square. Full-circle averaging of the *square* instead gives \(\sum_d |H_d(\tau,z)|^2\): it equates the two carry differences, not the carries within either pair. A high-band-restricted measure \(\mu\) weights these coefficients by \(\widehat\mu\); it does not give the exact zero-difference projection. Jensen is valid for its own probability measure and direction, but does not replace that measure by the full-circle one, commute a modular Gram product with the real-frequency integral, or turn the fourth expression into the square of the zero Fourier coefficient. Likewise a ratio \(\lambda\) with all four potentials zero is not a coefficient of this projected count: if the original norm retains such a free ratio, it must still be separately paid.

In A01, [same-prime collision reservoir, §1](a01-same-prime-collision-reservoir.md) retains \(t_e=t_{e'}\) by first pigeonholing **nonzero exact levels** of the high-band output and then taking the genuine positive same-level \(\ell^2\) count, with the common native prime selected from a bounded divisor menu. [Global-eighth row self-bootstrap, §§1–3](a01-global-eighth-row-self-bootstrap.md) keeps precisely the row-normalized analogue \(\sum_{p,t\ne0}W_{p,R}(t)^2\); equivalently this is the full-circle \(L^2\) of the already selected unprojected record enumerator per \(p\). [Shared-weight switching factorization, §1](a01-shared-weight-switch-factorization.md) needs this equality before its two switching frequencies can cancel. These are legitimate sources of the exact mask, not an assertion that the original high-band measure integrates to the mask. The same-level positive count is an \(\ell^1_{\tau,z}\) mass at \(d=0\), whereas the claim is \(\ell^2_{\tau,z}\) of that mass. Bounding the former by this result costs a code-support factor unless new information controls the phases or the actual occupied codes. [Modular three-code dual hyperbola, §6](a01-modular-three-code-dual-hyperbola.md) also constructs a larger modular Fourier expression with no literal integer carry in the code; applying the fixed-\(d\) claim to it as if the mask had survived is not justified.

## Regression

Run with Node: [support-fixed-carry-difference-four-state.js](../experiments/support-fixed-carry-difference-four-state.js). On actual \(P(X)=X^3\), the two \(p=14081\) records have the same literal carry \(253458\), unequal classes \(6516,454\), and nonzero potential-product difference (canonical \(\phi(x)=3x^2\)). Two \(p=47\) records have distinct literal carries \(49303,-14758\), nonzero modular class and potential-product differences, and appear in the unrestricted correlation but not its exact \(d=0\) coefficient. The script checks global score distinctness on the eight true endpoints, original row denominators, exact Fourier coefficient by integer formal exponent, and both multiplicity assertions in (1) on each full finite fixture. These fixtures verify normalization and the projection distinction, not asymptotic energy nor the existence of a counterexample to the scalar statement.
