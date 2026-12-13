# Balanced physical quadratic deformations and the real rational-arc veto

**Proved:** a uniform first absolute price for an arbitrary family of actual quadratic deformations. Its frequency inventory is the original real book, even at an old selected displacement. A quadratic residue-class compression gives a countervailing positive lower on a sufficiently thin rational comb. No assertion that a dominant angular level is concentrated on any such thin comb is made. The unrestricted scalar eighth moment remains open.

Let \(f(X)=aX^3+bX^2+cX+e\) and \(G(X)=\alpha X^2+\beta X+\gamma\) be fixed integral polynomials with \(a\alpha\ne0\). Let \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), \(F(\theta)=\sum_{x\in A}e(\theta f(x))\), \(e(t)=\exp(2\pi i t)\). Write \(L=M^{o(1)}\) for divisor losses with fixed polynomial height exponents. A probability density \(\mu\) on the circle may be any nonnegative density. In particular it can be the actual normalized weight \(|F(\theta)|^4|F(\theta+d)|^4/H(d)\), with the actual old displacement \(d\) fixed. For that choice,
\[
 \|\widehat\mu\|_{\ell^1}\le n^8/H(d).
 \tag{1}
\]
For the general estimate a missing norm below is interpreted as infinity.

## 1. Cross-deformation frequency budget

Let \(\mathcal H\) be any set of \(J\) distinct integers of polynomial height, and for each \(h\in\mathcal H\) let \(|w_{h,x}|\le1\) be any table independent of \(\theta\). Then
\[
 \int\frac1J\sum_{h\in\mathcal H}
       \left|\sum_{x\in A} w_{h,x}e(\theta(f(x)+hG(x)))\right|^2d\mu(\theta)
 \ll L\left(
    n+\min\left\{\frac{\|\widehat\mu\|_1}{J},
                  \frac{n\|\mu\|_2}{\sqrt J}\right\}\right).
 \tag{2}
\]
There is no requirement that the \(h\)'s form a progression and no low-fold assumption. The first term on the right even has an absolute constant with no divisor loss; the displayed form is convenient here.

Indeed put \(d_*=f(x)-f(y)+h(G(x)-G(y))\). The \(d_*=0\) terms are \(O(nJ)\) since \(f+hG\) is a cubic for every \(h\). For nonzero \(d_*\), put \(u=x-y\ne0\), \(v=x+y\), \(t=\alpha v+\beta\). Then \(u\mid d_*\) and
\[
 4\alpha^2 d_*/u
  = \alpha^2 a u^2+3a(t-\beta)^2+
                  4b\alpha(t-\beta)+4c\alpha^2+4\alpha^2 ht .
\]
Terms with \(t=0\) are an exact reflection with \(O(n)\) choices per \(h\). Otherwise \(t\) divides
\[
 R=4\alpha^2 d_*/u-\alpha^2 a u^2-3a\beta^2+4b\alpha\beta-4c\alpha^2 .
\]
If \(R=0\), the original identity and \(t\ne0\) give
\[
               4\alpha^2h=-3at+6a\beta-4b\alpha .
\]
Consequently **over all the frequencies together**, every actual \((x,y)\) yields at most one exceptional \(h\). Moreover for each fixed \(h\) the exceptional raw sum \(v\) is fixed, leaving at most \(n\) pairs. Thus the entire exceptional board costs \(O(nJ)\) (also at most \(n^2\)), not a cost at every frequency. All remaining representations of a given nonzero \(d_*\), over the **whole bank** of \(h\)'s, number \(L\): choose \(u\mid d_*\), then \(t\mid R\), and recover \(x,y,h\). Expanding the square and using \(|\widehat\mu|\le1\) pays \(O(n)\) for the exceptions. The generic contribution costs \(L\|\widehat\mu\|_1/J\), or \(L n\|\mu\|_2/\sqrt J\) by Parseval and at most \(J n^2\) distinct frequencies. Formula (1) is just the original signed expansion with all eight weights of modulus one.

## 2. A positive derivative-comb obstruction

Let \(p\) be odd prime, \(p\nmid\alpha\), \(p\mid D\), and suppose the actual residue loads of \(G(A)\) obey
\[
 E_p=\sum_{r\bmod p}\#\{x\in A:G(x)\equiv r\bmod p\}^2\le L n^2/p.
 \tag{3}
\]
This holds for typical \(p\le n\) at every fixed polynomial prime scale, by the degree-two fibres and divisor averaging of the nonzero *raw* differences before choosing \(p\). Fix an actual \(\theta_0\), a true amplitude \(V>0\), and an integer \(K\ge1\), all before the samples within the grid. Consider the real set
\[
 E=\{\theta=\theta_0+a/D+\xi \pmod 1:
       (a,p)=1,\quad |\xi|\le c_f V/(\sqrt{L}\,n M^2 DK),
       \quad |F(\theta)|\ge V\}.
\]
Then
\[
 \mu(E)\ll \frac{Lp}{V^2}
       \left(n+\min\left\{\frac{\|\widehat\mu\|_1}{Kp},
                    \frac{n\|\mu\|_2}{\sqrt{Kp}}\right\}\right).
 \tag{4}
\]
Retaining the exact constants gives the same conclusion with an adjusted \(L\). The grid may be wholly unrelated to the original weighting \(d\).

For the proof use the \(K(p-1)\) different actual integers
\[
                   h_{k,j}=(kp+j)D/p,\qquad 0\le k<K,\quad 1\le j<p,
\]
and the constant coefficient \(w_{h,x}=e(-\theta_0 hG(x))\). At any actual point of \(E\), put \(v_r=\sum_{G(x)\equiv r}e(\theta f(x))\). If the perturbation \(\xi h_{k,j}G(x)\) is temporarily removed, the tested sum is
\[
                  Z_j=\sum_{r\bmod p}v_r e_p(aj r).
\]
The missing zero frequency is exactly \(F(\theta)\). Since \(G\bmod p\) has \((p+1)/2\) possible outputs, finite Parseval and Cauchy give
\[
   p^{-1}\sum_{1\le j<p}|Z_j|^2
        =\sum_r|v_r|^2-|F(\theta)|^2/p
        \ge \frac{p-1}{p+1}\frac{|F(\theta)|^2}{p}.
\]
This is a positive **nonzero** lower, not an absolute-value sum of signed sidebands. To control the real perturbation expand \(e(\xi h_{k,j}G(x))-1\) in its absolutely convergent series. For the \(m\)-th term use the Fourier transform of the actual residue sums with coefficients \((G(x)/C_G M^2)^m\), whose normalized squared norm is at most \(E_p\) by Parseval; the additional \((k+j/p)^m\) costs at most \(K^m\). Summing the series in this \(j\)-norm gives error \(O_G(|\xi| M^2DK\sqrt{E_p})\). The definition of \(E\) therefore retains a lower \(\gg V^2/p\) for every block \(k\). Integrate over the actual \(E\) and apply (2) to all \(K(p-1)\) integers. This proves (4).

In the **critical near-sixth low-fold model** one can also replace the right side by \(Lnp/V^2\), including \(K=1\): each fixed \(h\ne0\) already satisfies the stronger \(\int|F_{h,\theta_0}|^2 d\mu\ll Ln\). To see this, bound one old fourth power by \(n^4\), then expand the other fourth power and the two deformed slots. A surviving pair must have
\[
      h(G(x)-G(y))\in 3f(A)-3f(A),
      \qquad |h(G(x)-G(y))|\ll_G |h|M^2 .
\]
The [all-grid theorem](../checkpoints/original-critical-all-grids-and-raw-square-lifting.md) gives at most \(Ln\) possibilities at stride \(|h|\) and \(K=O_G(1)\) (independently of the size of \(h\) at polynomial height). A nonzero value has divisor-many representations, the zero difference has \(O(n)\), and the complementary true binary convolution costs \(T_4\le Ln^2\). Since \(H(d)\ge n^{6-o(1)}\) this gives the assertion. Allowing a fixed rebase \(\theta_0\) does not change this support argument.

## 3. Exact limit of the conclusion

A rational grid has a common rebase in (4). A dominant level can occupy \(1/L\) of all grid cosets with bright teeth without concentrating in a narrow interval of rebases. Replacing \(\theta_0\) by a different base for every sampled point invalidates the fixed coefficients in (2). Averaging an exact old comb instead of the full true circle admits aliases of the deformed scores: even if the old lag vanishes, \(D\) can divide \(h(G(x)-G(y))\) without the true quadratic difference being zero. Neither ring orthogonality nor the positive lower above erases those aliases. Thus the result is a real veto for one prescribed narrow comb (or a budgeted union), not a claimed global \(n^5\) inequality.

[Finite regression](../experiments/support-astra63-quadratic-deformation-bank.py) tests the literal factor identity, exceptional bank multiplicities, finite quadratic-image Parseval, and real aperture stability. It is a diagnostic, not an asymptotic proof.

## 4. Same old marked row: absolute source sum and a genuine nonzero lower

Here \(M\le n^C\). Keep the same old prime \(p\), true row
\[
 i(P)=\big(\sum_{\nu=1}^4 f(P_\nu),\ f(P_1)+f(P_2)\bmod p\big),
 \qquad W=\sum_i m_i^2,
\]
with \(m_i\) full row sizes. A typical \(p\asymp n\) has raw residue collision count \(\le Ln\), and \(T_4\le Ln^2\). Signs and a fixed true old displacement can be kept in arbitrary tables \(|w_{h,P,Q}|\le1\) on the matched actual records, independent of the angle \(\theta\); masks are permitted. In particular one may keep the original unit phase of a fixed old real displacement. Put
\[
 \mathcal A_h(\theta)=W^{-1}\sum_P
   \left|\sum_{Q:i(Q)=i(P)} w_{h,P,Q}\,e\!\left(\theta\,\mathcal F_h(Q_1)\right)\right|.
\]
For \(\mathcal F_h=f+hG\), or for the pure probe \(\mathcal F_h=hG\) with \(h\ne0\) throughout the bank, one has
\[
  \int \mathbb E_{\mathcal H}\mathcal A_h^2\,d\mu
   \ll L\left[\frac{n^4}{W}+
       \frac{n^3}{W}\min\left\{\frac{\|\widehat\mu\|_1}{J},
                  \frac{n\|\mu\|_2}{\sqrt J}\right\}\right].
 \tag{5}
\]
Indeed source Cauchy with weights \(m_{i(P)}\) leaves the reciprocal multiplicity in its square. After taking absolute values of the integrated Fourier coefficients, summing \(P\) cancels it exactly. For two fixed first roots \(x,y\) of the targets in the squared row, the other first-block roots have one prescribed score difference modulo \(p\) and cost \(\ll Ln\): the relation on raw residues has degree at most three in each direction, and \(2v_r v_s\le v_r^2+v_s^2\) pays it by the raw collision count. The last two true binary scores have a prescribed **integer** difference and cost \(\le T_4\) by Cauchy on their representation counts. Thus each fixed \((x,y)\) costs at most \(Ln^3\) true same-row target pairs. Multiplying the generic and exceptional counts of §1 by this price proves (5). For the pure probe the nonzero frequency is just \(h(x-y)(\alpha(x+y)+\beta)\); choose all three signed factors of the prescribed integer. Zero frequencies for \(h\ne0\) have \(O(n)\) actual pairs per \(h\). If all pure deformation indices are multiples of \(D_1\), the generic two Fourier norms in (5) can both be restricted to the **nonzero** frequencies in \(D_1\mathbb Z\): the second is then the restricted \(\ell^2\) norm of \(\widehat\mu\), not the whole \(L^2\) norm. This is exact at the original real angle and can be combined with typical-modulus divisor pruning of a fixed finite-bandwidth level weight.

For the original weight \(\mu\) in (1), \(H(d)\ge T/L\), \(T\ge n^{5+\delta}\), and \(W\ge T/p\), (5) gives a power saving for \(J\ge n^{2-2\delta+\epsilon}\). At \(T=n^{6-o(1)}\), every power-long bank suffices, without the critical-height low-fold hypothesis. This is a different deformation from literal translation, not a claim about a translated root lying in \(A\).

There is a positive version of the narrow-comb argument for the **pure** probes on these same rows. Fix weights \(w_{P,Q}\), with
\[
        \left|\sum_{P,Q:i(P)=i(Q)}w_{P,Q}\right|\ge W/L .
 \tag{6}
\]
The unsigned table qualifies immediately; an old signed table qualifies only if it has separately obtained this same-stock lower. Let \(q\ne p\) be a typical independent auxiliary prime at a fixed polynomial scale \(q\ll W/(n^4L_1)\), with \(q\nmid2\alpha\), where \(L_1\) can absorb subpower losses. Before the retunes delete matched records with \(2\alpha Q_1+\beta\equiv0\bmod q\). The unique possible exact zero raw root costs at most \(L\sqrt{W n^3}\): for this fixed root in both targets, the row calculation above gives square multiplicity \(\le Ln^3\), and Cauchy with the full rows gives the incoming count. All other critical residues cost \(o(W/L)\) for typical \(q\) by averaging the finitely many dyad divisors of each nonzero \(2\alpha Q_1+\beta\). Thus the remaining table retains (6) with an adjusted loss.

For every fixed actual rebase \(\theta_0\), \(q\mid D\), and \(K\ge1\), use the pure probes with
\[
 h_{k,j}=(kq+j)D/q,\qquad 0\le k<K,\ 1\le j<q,\qquad
 w_{h,P,Q}=w_{P,Q}e(-\theta_0 hG(Q_1)).
\]
On each actual point \(\theta=\theta_0+b/D+\xi\) with \(q\nmid b\), \(|\xi|\le1/(L'M^2DK)\), this bank satisfies
\[
                         \mathbb E_{k,j}\mathcal A_{h_{k,j}}(\theta)^2
                                      \gg\frac1{L'q}.                         \tag{7}
\]
For the exact residue lower set \(\kappa=4\alpha\gamma-\beta^2\). The function \(\chi_q(4\alpha r-\kappa)\) is \(+1\) on every retained actual label \(r=G(Q_1)\bmod q\) by
\(4\alpha G(x)-\kappa=(2\alpha x+\beta)^2\). Its Fourier expansion on the \(j\)-axis multiplied by \(b\) has zero constant and all other coefficients of magnitude \(q^{-1/2}\). Thus at zero perturbation the same signed combination of nonzero tests recovers the entire central target sum of **each** source. The normalized mean of their absolute values is at least a constant times \(q^{-1/2}\) times the central source sum \(\ge1/L\), by triangle inequality and (6). This does not require any row's signed residue distribution to be close to uniform.

For the real error, let \(m_{i,r}\) count full row members at \(G(Q_1)\equiv r\bmod q\). Typical \(q\) also gives
\(\sum_{i,r}m_{i,r}^2\ll L W/q+Ln^4\):
nonzero *true* quadratic differences use divisor averaging before selecting \(q\), while equality of two such true values costs \(O(n)\) choices for the first roots, each priced \(Ln^3\). Use the series and normalized Parseval error in §2 for each source. The averaged \(\ell^2\) error of one row before the \(W^{-1}\) normalization is at most
\(O(|\xi|M^2DK)(\sum_r m_{i,r}^2)^{1/2}\).
The weighted source sum is bounded by Cauchy, since
\(\sum_i m_i (\sum_r m_{i,r}^2)^{1/2}\le\sqrt{W}(\sum_{i,r}m_{i,r}^2)^{1/2}\).
Consequently averaging in \(j\) and summing sources costs at most \(O(L|\xi|M^2DK/\sqrt q)\); the radius chosen in (7) leaves half the lower. Jensen now gives (7). The \(q^{-1/2}\) angular-radius loss from pointwise control is unnecessary. This keeps the same actual low-phase table, prime and displacement. Combining (7) with (5) only excludes sufficiently coherent **fixed-rebase narrow combs** of substantial true weight; it does not supply such weight. Exact comb averaging aliases already carry \(q\mid G(x)-G(y)\), at the scale of this positive lower.

## 5. More than one coefficient: genuinely curved polynomial retunes

Take \(\mathcal F_t(x)=f(x)+\lambda(t)x^2+\nu(t)x\) for integral polynomials of fixed degree and polynomial-height coefficients. Allow any bank of actual \(t\)'s up to \(M^B\) in absolute value, with distinct indices. Put
\[
 S(t)=(b+\lambda(t))^2-3a(c+\nu(t)),\qquad
 d_0=\max\{2,\deg\lambda+1,\deg\nu\}.
\]
Suppose \(S\) is nonconstant. Both (2) and (5) continue with a factor
\(M^{\max(1,B)/d_0+\epsilon}\) multiplying only the generic frequency-norm contribution. If \(\deg S=2\), this factor can instead be \(M^\epsilon\), with uniform constants. To see this, choose the signed raw gap \(u\mid d_*\) at any nonzero frequency and use the actual raw sum \(v\); the exact curve is
\[
       3av^2+4(b+\lambda(t))v+4(c+\nu(t))+a u^2=4d_*/u .
 \tag{8}
\]
Completing the square gives
\[
 \big(3av+2(b+\lambda(t))\big)^2
                    =4S(t)-3a^2u^2+12ad_*/u.
\]
The right side is not a square over \(\mathbb C[t]\) except for at most one constant shift of \(4S\): two distinct square polynomials cannot have nonzero constant difference unless both are constant. All exceptional frequencies with a square shift therefore lie on the **same** two raw-sum graphs over \(t\), and cost \(O(n)\) pairs for each actual \(t\), at all frequencies together. Zero frequencies are paid as before by the cubic degree. The generic curve (8) is absolutely irreducible and has degree \(d_0\) in the original physical \((t,v)\) box, without enlarging \(v\) by the possibly high-degree substitution. Apply the coefficient-uniform [Bombieri–Pila theorem, as stated by Pila](https://people.maths.ox.ac.uk/pila/alcurves.pdf), and the raw-gap divisor estimate already described. For the quadratic \(S\) case, completing its square gives a binary norm of nonzero target outside its unique discriminant-zero shift. At that shift the equation has at most two raw sums per parameter, whether or not the leading coefficient is a rational square, so it is paid in the exceptional board. For the varying quadratic norm, factor if split; otherwise the same divisor bound over bounded-degree number fields and unit-box estimate as in [the power-label argument](../checkpoints/original-rational-shift-power-labels.md#1-a-uniform-one-variable-lemma) applies with polynomial height. Ordinary translations are examples where \(S\) is constant, so this comparison must not be applied to them as if they were transverse curves.

The additional [deformation regression](../experiments/support-astra63-quadratic-deformation-bank.py) checks the fixed-real-weight Gauss recovery on full marked rows and exact curved identities with both the generic and the single-shift square cases. It does not test a global angular coverage implication.
