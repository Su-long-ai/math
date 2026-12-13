# The true bright mixed-arc center graph has large additive energy

**Status.** This is an inverse statement about actual frequencies, not a
global moment bound, an affine-center theorem, or an argument that pays the
zero score-lag in a mixed Fejér test. In the physical near-sixth chart it
extracts a large low-fold subset of the full \((\alpha,\beta,\tau)\) frequency
graph, even when both \(\beta\) and \(\tau\) were selected adaptively for
every native \(\alpha\). It also applies with one fixed root mask.

## 1. True input and its joint Fourier budget

Write \(S=f(X)\), \(n=|X|\), and \(a_s=\#\{(x,y)\in X^2:f(x)+f(y)=s\}\);
multiplicities are retained. Let \(\Lambda=H\Omega>0\), where \(H\) is a
positive integer comparable to the length of the genuine real top word,
and \(Q\) be the finite complementary modulus. Define
\[
 A_{c,u}=\sum_{\substack{s\equiv c\pmod Q\\
                \lfloor s/\Omega\rfloor=u}} a_s,\qquad
 \widehat\nu(b,t)=n^{-2}\sum_s a_s e(bs/Q+ts/\Lambda).
\]
Hypothesize, for \(L\ge1\),
\[
 QH\le L n^2,\qquad
 \sum_{c,u} A_{c,u}^2\le L n^2.                                      \tag{1}
\]
Here and below the implied constants at fixed dilation do not depend on
\(P,Q,H,n\); their subpower losses are absorbed in \(L\). Assume the true
score range is \(O(\Lambda)\). If bins wrap under \(u\bmod H\), the bounded
number of translates costs only a constant in (1).

For any fixed \(C\),
\[
 \sum_{b\bmod Q}\sum_{|t|\le C H}|\widehat\nu(b,t)|^2 \ll_C L^2.       \tag{2}
\]
Indeed use Parseval in \(b\) first, then dominate frequencies \(|t|\le CH\)
by nonnegative triangular Fejér weights at length \(2CH+O(1)\), with
coefficients at least \(1/2\) on the retained band. Within each fixed
actual score residue \(c\), the resulting kernel between top bins
\(u,v\) is \(\ll_C H(1+\|u-v\|_H)^{-2}\), where the bins have normalized
length \(1/H\). Adjacent bins are included in the constant term of this
bound, and summing through all translates uses the bounded physical
range. Thus the right side is
\(\ll_C QH n^{-4}\sum_{c,u}A_{c,u}^2\), proving (2).

In the near-sixth physical chart with \(H=P^r\), \(Q\asymp P^h\),
\(h+r=k\), the pair weights are bounded by the binary divisor estimate on
the positive monotone shell (bounded exceptional scores are removed if
needed). For the short host
\(Z=(2Y-2Y)\cap[-C\Omega,C\Omega]\), \(Y\) containing \(2S\), use the
actual short-score estimate \(|Z+Z|\le L P^h\) and typical projection of
\(Z\) onto at least \(P^h/L\) classes modulo \(Q\). Any single fibre \(K\)
of \(Z\) has at most \(L^2\) elements: translate \(K\) by one representative
of each of those classes, obtaining mutually disjoint translates in
\(Z+Z\). Inside a genuine \((c,u)\) bin all score differences lie in
\(Z\cap Q\mathbb Z\); multiply its cap by the binary representation
bound. This gives (1) after enlarging \(L\), since \(\sum A_{c,u}=n^2\).
For \(Q=(P-\lambda)^h\) the typical projection theorem is needed:
an ordinary average over divisors \(P-\lambda\) alone would not supply
a factor \(P^{-h}\). The underlying physical chart and typicality are
the same as in the polynomially sampled projection and fixed physical
shear checkpoints.

## 2. Simultaneous inversion of BOTH chosen center coordinates

Let \(R\) be a native modulus (in the application \(R=P^j\)).
Let \(B\subset \mathbb Z/R\mathbb Z\), and for each \(\alpha\in B\)
choose arbitrary \(\beta_\alpha\bmod Q,\ |\tau_\alpha|\le C H\)
such that at the actual angle
\[
 d_\alpha=w+\alpha/R+\beta_\alpha/Q+\tau_\alpha/\Lambda
\quad\text{we have}\quad
 |F_v(d_\alpha)|\ge\eta n,\qquad
 F_v(d)=\sum_{x\in X}v_x e(df(x)),\quad |v_x|\le1 .                 \tag{3}
\]
The common real offset \(w\) and the root weights \(v\) are fixed across
\(\alpha\). There is no regularity hypothesis on the selected centers.
Let
\[
 \Gamma=\{(\alpha,\beta_\alpha,\tau_\alpha):\alpha\in B\}
     \subset \mathbb Z/R\mathbb Z\times\mathbb Z/Q\mathbb Z\times\mathbb Z.
\]
For every fixed \(\ell\ge2\), count ordered genuine \(2\ell\)-word additive
energies \(E_\ell(B)\) and \(E_\ell(\Gamma)\) in these groups. Then
\[
 E_\ell(\Gamma)\gg_{C,\ell} L^{-2}\eta^{12\ell} E_\ell(B).          \tag{4}
\]

**Proof.** Put \(z_s=e(ws)\,{\rm coeff}_s(F_v^2)/a_s\) for \(a_s>0\),
so \(|z_s|\le1\). The coefficient here is taken in the physical score
variable before shifting the angle. Choose unit scalars \(\lambda_\alpha\)
making
\[
 \lambda_\alpha\mathbb E_{s\sim\nu}
  z_s e\big((\alpha/R+\beta_\alpha/Q+\tau_\alpha/\Lambda)s\big)
       = |F_v(d_\alpha)|^2/n^2\ge\eta^2,
 \quad \nu(s)=a_s/n^2.
\]
Set \(U_s(t)=\sum_{\alpha\in B}\lambda_\alpha e(\alpha t/R)
e((\alpha/R+\beta_\alpha/Q+\tau_\alpha/\Lambda)s)\), with
\(t\in\mathbb Z/R\mathbb Z\). Pointwise Jensen in the genuine \(s\)
and then averaging in \(t\) give
\[
 \mathbb E_t\mathbb E_{s\sim\nu}|U_s(t)|^{2\ell}
 \ \ge\ \mathbb E_t|\mathbb E_{s\sim\nu}z_sU_s(t)|^{2\ell}
 \ \ge\ \eta^{4\ell}E_\ell(B).                                    \tag{5}
\]
The first step uses \(|z_s|\le1\); hence the ensuing upper bound uses
the original positive pair-score measure, not the possibly signed mask.

One must not replace \(\alpha\) by arbitrary modular representatives
incorrectly at this point. If \(\sum\alpha-\sum\alpha'\) is zero
modulo \(R\), its contribution to \(e(s\,(\sum\alpha-\sum\alpha')/R)\)
is exactly one because **the same physical \(s\) is integral**. Thus
expanding the left of (5) leaves precisely the \(\alpha\)-cycles with
factor \(\widehat\nu(\sum\beta-\sum\beta',\sum\tau-\sum\tau')\), times a
unit phase. By (2), at most \(O_{C,\ell}(L^2\eta^{-8\ell})\) pairs
\((b,t)\), \(|t|\le2\ell CH\), have \(|\widehat\nu(b,t)|\ge\eta^{4\ell}/2\).
All other terms, in total absolute value, contribute at most half
the right side of (5).

For a fixed pair \((b,t)\) the remaining unweighted cycle count is
an additive-energy translate of \(\Gamma\), namely
\(\sum_g r_{\ell\Gamma}(g)r_{\ell\Gamma}(g-(0,b,t))\).
Cauchy bounds it by \(E_\ell(\Gamma)\), also for a nonzero defect.
This proves (4). No assumption of positive cycle signs after the
translation is needed.

## 3. The actual low-fold angular subset; limits

In the application \(|B|\ge R/L\), \(\eta\ge 1/L\), \(L=P^{o(1)}\).
The \(\ell=2\) instance of (4) and
\(E_2(B)\ge |B|^4/R\) give \(E_2(\Gamma)\ge|\Gamma|^3/P^{o(1)}\).
Quantitative Balog–Szemerédi–Gowers and Plünnecke then give
\(\Gamma'\subset\Gamma\), \(|\Gamma'|\ge R/P^{o(1)}\), and
\(|m\Gamma'-m\Gamma'|\le R P^{o(1)}\) for every fixed \(m\).
The angle map \((\alpha,\beta,\tau)\mapsto\alpha/R+\beta/Q+\tau/\Lambda\)
is a homomorphism to the torus. Consequently the actual angle set
with the common offset removed has the same upper bound on fixed folds,
and contains \(R/P^{o(1)}\) angles if the map is injective on the selected
box. For instance \(\gcd(R,Q)=1\) and \(2CH/\Lambda<1/(RQ)\) suffice:
a nonzero finite rational difference is at least \(1/(RQ)\), while a
zero finite difference forces equal native residues. The physical
near-sixth scales have this separation.

Exact top-floor Fourier decomposition can have an additional bounded
phase \(e(-(\tau/H)\{f(x)/\Omega\})\). Partition its fractional part
into at most \(P^{o(1)}\) prescribed bins of width sufficiently small
relative to the original subpower amplitude bound, and in each bin
freeze that bounded phase to its center. The approximation error is
at most \(O(|\tau|/H)\) times the bin width times the number of roots.
A modal bin yields one common indicator mask while retaining
\(R/P^{o(1)}\) distinct \(\alpha\) and subpower amplitudes, whenever
the original floor decomposition supplied that many bright modes.
The previous proof applies verbatim; it is not necessary to pretend
that an \(\alpha\)-adaptive mask was fixed.

With a nonnegative indicator of size \(\ge n/P^{o(1)}\), the same
selected shifts also satisfy the actual overlap lower bound
\[
 \int |F_v(\theta)|^4 |F_v(\theta+d_\alpha)|^4\,d\theta
 \ \ge\ |F_v(0)|^4 |F_v(d_\alpha)|^4/|4S| .
\]
This is the pointwise evaluation of
\(F_v(\theta)^2F_v(\theta+d_\alpha)^2\), whose coefficient support lies in
the true \(4S\), followed by Cauchy and Parseval. It is not a proof that
the positive overlap on the full original unmasked root set is
monotone under adding other roots.

The new assertion is **additive structure of the full selected bright
graph**, with its native \(\alpha\), finite \(\beta\), and real-band
\(\tau\) coordinates simultaneously retained. It does not turn arbitrary
small-doubling graphs into affine lines or compact convex progressions
with polynomial bounds. In particular, the mixed-angular Fejér test on
a span of \(P^j/U\) nominal winners still has a matching zero-score
diagonal cost; large graph energy alone does not discard that term.
