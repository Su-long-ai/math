# One-pole rational Stein scores: a degree-dependent true integer price

**Unrestricted \(E_8\) remains open.** Use the true four-root surface \(S\), fixed score difference \(C\ne0\), relative score field \(F_0\), and Stein base \(B\) from [the two-pole receiver](https://github.com/Su-long-ai/math/blob/657131a6b74cf26c39cb66519da9cf6df1a9ccd8/notes/support-native-rational-stein-poles.md). Assume now that \(B\) has genus zero and that \(a:B\to\mathbb P^1\) has exactly **one** geometric pole. Write \(m=[F_0:\mathbb Q(a)]\), bounded in terms of the degree of \(S\). The number of true rows is
\[
              O_{\kappa,D}\big(L(n+M^{3/m})\big).
\]
If enough true rows are present to recover the base coefficients, the \(n\)-alternative may be omitted. In particular, if \(M\le n^{C_0}\) and \(m\ge3C_0\), this whole surface costs \(O_{\kappa,D}(Ln)\) per actual \(C\), irrespective of the native geometric fibre genus and either native chord degree. At critical height \(M\asymp n^2\), the limb starts with \(m=6\).

The bounded-height plane Stein reconstruction from finite projection, the block resolvent, and actual smooth point interpolation is already proved in the cited note, §§1–2. Use its initial \(O_{\kappa,D}(n)\) alternative as needed. In the remaining case the normalization \(B\simeq\mathbb P^1_\mathbb Q\) and the score function have polynomial coefficient heights. Its unique geometric pole is fixed by Galois, hence rational; its homogeneous coordinates have polynomial height by the rational root theorem for the bounded-degree denominator. A further rational linear-fractional parameter transformation of polynomial height sends this pole to infinity. Therefore
\[
                            a=P(t),\qquad P\in\mathbb Q[t],\quad \deg P=m,
\]
with polynomial coefficient height. There is no assumption that \(t\) is integral or that \(P\) is integer-valued on \(\mathbb Z\).

## 1. Exact \(p\)-adic integrality on rational parameters

For each prime \(p\), extend \(v_p\) to a fixed algebraic closure of \(\mathbb Q_p\), with \(v_p(p)=1\), and factor
\[
                        P(T)=c\prod_{j=1}^m(T-\rho_j)
\]
there, retaining multiplicities. The local set of \(t\in\mathbb Q_p\) such that \(v_p(P(t))\ge0\) is a union of at most \(m\) ordinary rational \(p\)-adic balls. To see this, for each root \(\rho_i\) define the continuous increasing piecewise-linear function
\[
             F_i(d)=v_p(c)+\sum_{j=1}^m\min(d,v_p(\rho_i-\rho_j)).
\]
It is strictly increasing because of the term \(j=i\); its ranges at the two ends of the real line are unbounded in both directions. Denote its zero by \(d_i\). If \(v_p(t-\rho_i)\ge d_i\), the ultrametric inequality gives \(v_p(P(t))\ge0\). Conversely choose a closest root \(i\) for a true \(t\) not a root. If the distance valuations coincide in a term, closeness gives the opposite inequality needed for equality. Thus
\[
                    v_p(P(t))=F_i(v_p(t-\rho_i)).
\]
Exact roots themselves belong to the corresponding closed balls. Intersect each algebraic ball with \(\mathbb Q_p\): if nonempty, choose any rational local center from it, and its radius in valuation is \(\lceil d_i\rceil\). This works with repeated roots, negative radii, and nonsplit local polynomials. It is no approximation to the original integrality set.

Outside the prime factors of the leading numerator and the common coefficient denominator of \(P\), the local condition is exactly \(t\in\mathbb Z_p\), because the leading coefficient is a unit and any negative \(v_p(t)\) makes the leading term strictly dominant. The total number of bad primes is \(O_D(\log M/\log\log M)\). Pick one allowed ball at each bad prime. The full rational intersection of these balls and the good-prime \(\mathbb Z_p\)'s is one rational affine progression \(t=t_0+d\mathbb Z\), \(d\ne0\). Indeed, put \(v_p(d)\) equal to the selected integer ball radius, zero at other primes. Choose a rational simultaneous center \(t_0\) by clearing enough local denominators at the finitely many bad primes and using the usual integer CRT. Then membership is equivalent to \((t-t_0)/d\in\bigcap_p\mathbb Z_p=\mathbb Z\). Empty local sets give no progressions. There are at most \(m^{\omega(\mathrm{bad})}=L\) progressions. No height bound on \(t_0,d\) is needed in the next step.

## 2. An honest archimedean sublevel

For each progression the exact polynomial \(Q(U)=P(t_0+dU)\) is integer-valued on all of \(\mathbb Z\). Its nonzero leading coefficient has archimedean absolute value at least \(1/m!\), since \(m!\) times that coefficient is its integral \(m\)-th forward difference. If \(|Q(U)|\le V\) for real \(U\), complex factorization implies \(U\) is within \((m!V)^{1/m}\) of some complex root, hence within that distance of its real part. The real sublevel is contained in a union of at most \(m\) intervals of this radius. It contains \(O_m(1+V^{1/m})\) integers. The true score range has \(V=O_\kappa(M^3)\), so the total number of actual \(a\)'s is \(O_{\kappa,D}(L(1+M^{3/m}))\). For each actual \(a\) both nonzero chord scores \(a,b\) have divisor-sized integer fibres. Sum these, adding the initial raw-row or finite-score alternatives of the base reconstruction.

One pole alone does not constrain \(m\) from below. For instance a genuine rational base can have \(a=A t^2+B\) with both native elliptic curves acquiring moving rational sections (pure example \(a=t^2+432,\ b=t^2+27648\), with points \((H,Y)=(a,at)\) and \((b/4,bt/8)\)). This numerical degree argument does not assert a subpower score menu for that type, nor does it replace the [one-native-quadratic cover result over the unextended score field](https://github.com/Su-long-ai/math/blob/2fb6760da42f049046ac3e6a459af6f51c0b2d6d/notes/support-native-single-quadratic-cover.md).

Regression: [check_native_one_pole_steins.py](../experiments/check_native_one_pole_steins.py).
