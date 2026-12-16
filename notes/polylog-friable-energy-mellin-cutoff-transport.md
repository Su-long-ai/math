# Primitive Mellin cutoff transport and a chronological comparison

2026-12-16 UTC. These are exact positive reductions for the selected
polylog-smooth energy problem. **The unrestricted estimate
\(E\ll X^{3/4-\delta}\) is not proved here.**

## 1. Exact cancellation of the common-gcd factor

Keep the prime palette \(I\) frozen and finite, and insert an actual
prime \(p\notin I\). Write \(\mathcal S_I(T)\) for the corresponding
positive smooth integers up to \(T\). Define at a common physical
height \(T\):
* \(E(T)\), the ordinary fourth energy of the old stock;
* \(G_p(T)\), the part of it whose common difference is divisible
  by \(p\), including zero;
* \(B_p(T)\), the exact comparison \(a-a'=p(d-d')\), with
  \(a,a'\) old at height \(T\) and \(d,d'\) old at height \(T/p\);
* \(C_p(T)\), the sole-new-prime term \(a+b=c+pd\) with those
  same physical heights.

All long roots are \(p\)-units, so the centered inequality is
\(C_p(T)\le\sqrt{(E(T)-G_p(T))B_p(T)}\).
For \(\beta>0\) apply the common Mellin integral
\[
                  \mathcal M(F)=\int_0^\infty
                          F(T)\,\beta T^{-1-\beta}\,dT .
\]
It weights every actual word by its maximum physical root to
the power \(-\beta\). All these positive sums converge for
a fixed palette: its smooth count grows at most as a fixed
power of \(1+\log T\). The actual gcd \(g\) of the four roots
always belongs to the **old** palette, including in mixed and
gap-divisible terms. Dividing it out preserves the original
equation and the \(p\)-gap condition; in the two mixed terms
\(g\) divides the unscaled short roots because it is a
\(p\)-unit. Thus in all four terms (also with nonzero gap),
\[
      \mathcal M(F)=\zeta_I(\beta)\,\mathcal M(F_{\rm prim}),
      \quad
      \zeta_I(\beta)=\prod_{q\in I}(1-q^{-\beta})^{-1}.
\]
Cauchy inside the common height integral cancels this **same**
Euler scalar and yields
\[
 \mathcal M(C_{p,\rm prim})
 \le \sqrt{
    \big(\mathcal M(E_{\rm prim})-\mathcal M(G_{p,\rm prim})\big)
       \mathcal M(B_{p,\rm prim})}.                         \tag{1}
\]
This is not a claim about sharp-height primitive Cauchy, and
does not follow by deleting gcd classes from an \(L^4\) norm.

An equally useful version uses a product weight. Put
\(s=\beta/4\), \(F(\theta)=\sum_{n\in\mathcal S_I}n^{-s}e(n\theta)\),
\(H(\theta)=F(p\theta)\); these are absolutely convergent
for fixed \(I\). Use unscaled old weights on all roots,
including the short ones. Centering in the \(p\)-grid gives
the identical inequality before primitive restriction; scaling
all four unscaled roots by \(g\) contributes \(g^{-4s}\).
Thus it factors the same Euler scalar, and gives (1) for
these product-weighted terms, with no height integral needed.
The original new term in \(\|F_{\le p}\|_4^4\) carries an
additional \(p^{-s}\). The ordinary new configurations with
at least two marked roots, or the sole marked root of
exponent at least two, cost \(O(p^{-2s})P_I\) after dividing
by the old Euler scalar, where \(P_I\) is the weighted primitive
old energy. This is just ordinary fourth-norm Hölder for
\(F(\theta)+\sum_{k\ge1}p^{-ks}F(p^k\theta)\);
the additional factor \(1-p^{-\beta}\) in the new primitive
energy is at most 1. If \(P_{[1,y]}\le\exp(o(y^{2/3}))\) at some
\(\beta<3/4\) with \(\beta>2/3\), it would suffice for the
target: the full weighted energy is its Euler scalar times
this, the scalar is also \(\exp(o(y^{2/3}))\), and each word
on \([1,X]\) is given weight at least \(X^{-\beta}\).

## 2. Exact donor recovery on the entire primitive comparison

For the nonzero-gap part \(B_{p,\rm prim}^*(T)\), take any
\(m\in\mathcal S_I(Y)\), and scale **both** pairs by \(m\).
The genuine donor short pair \(D\) at gap \(v\) has height
at most \(TY/p\), while the genuine destination long pair
\(Z\) at gap \(pv\) has height at most \(TY\).
The original comparison is primitive. Consequently
\[
            \gcd(\gcd(Z_1,Z_2),\gcd(D_1,D_2))=m .
\]
For any given \((Z,D)\) the common physical multiplier is
known exactly, and the original pairs are recovered by
division. No coprimality of \(m\) to the gap is needed.
This does not assume that **either** primitive comparison
pair is itself coprime, has a small gcd, or avoids any bank.
Consequently, writing \(G_p^*(U)\) for the nonzero old gap
energy at height \(U\),
\[
  \Psi_I(Y)^2 B_{p,\rm prim}^*(T)^2
       \le E(TY/p)\,G_p^*(TY).                            \tag{2}
\]
For example with the full old cutoff and \(Y=p\) the
donor count is \(p-1\). At a uniform reference supporting
\(E_{\rm full}(2PT)\ll P^\beta E_{\rm ref}\), the bank
\(p\asymp P\) has, at this sharp stage,
\[
 \sum_p B_{p,\rm prim}^*(T)/E_{\rm ref}
       \ll \sqrt{M K P^\beta}/P,\qquad
 K=O(\log(PT)/\log P).
\]
Here one uses the genuinely common enlarged stock and
counts at most \(K\) bank prime divisors on each of its
nonzero differences. In the original \(P\asymp L^{3/2}\),
\(T\le X\), \(\beta\uparrow3/4\) budget this is
\(L^{5/16+o(1)}\), below the comparison threshold.

The norm on the right of (2) is still **full**. Integrating
it and converting both references to their primitive energies
reintroduces two Euler factors before taking the square root.
For product weights, summing instead over **all** old
smooth \(m\) with weight \(m^{-\beta}\) cancels this cost
exactly but gives just the original comparison estimate:
the injection becomes the whole ordinary nonzero comparison
because its actual gcd is exactly the scale. In this form it
is the identity behind
\(B_{p,\rm prim}^*\le\sqrt{P_I Q_{I,p}}\) for the weighted
primitive gap sector \(Q_{I,p}\). In particular one cannot
claim the sharp \(P\)-donor factor again after full removal of
the Euler factor. In the double-donor expansion, for distinct
labels the common gcd of the two long destination pairs is
coprime to the actual donor pair's gcd; this excludes two
simultaneous prime densities, whose Euler correction
\(\prod_q(1-q^{-2\beta})\) is bounded for \(\beta>1/2\),
not the missing full Euler factor.

## 3. Random chronological insertion preserves a common primitive derivative

The product-weighted primitive recurrence admits an exact
common-reference analogue without treating earlier cutoff
energies as equal. In a band of \(M\) primes \(p\asymp P\),
start with the fixed lower palette, and independently
make each band prime active with probability \(t\).
Let \(P_I(\beta)\) denote the weighted primitive energy,
and \(\mathcal P(t,\beta)=\mathbb E_t P_I(\beta)\).
This is exactly \(\sum_w w_\beta t^{k_w}\), with \(k_w\)
the number of distinct band primes in the primitive word.
Differentiating the independent Bernoulli law gives
\(\partial_t\mathcal P=\sum_p\mathbb E_{t;\,p\notin I}
(P_{I\cup\{p\}}-P_I)\). This uses only the actual moment,
not a random-residue assumption.

On any old palette \(I\) use the product version of (1) and
\(B_{p,\rm prim}^*\le\sqrt{P_I Q_{I,p}}\).
The zero mixed gap is bounded by
\(\zeta_{[1,2P]}(\beta/2)^2\), a subpower at the desired
\(\beta>2/3\). Pad \(\mathcal P\) by
\(P^{10}\zeta_{[1,2P]}(\beta/2)^2\) and call its logarithm
\(\varphi(t,\beta)\); the padding makes the zero-gap
contribution negligible after division, and is decreasing
in \(\beta\).
For each genuine primitive old word the admissible
gap-dividing \(p\)'s lie outside its support. Its Bernoulli
weight is the same \(t^{k_w}\) for every such \(p\).
Since the physical difference is nonzero, there are at
most \(O(\log(abcd)/\log P)\) such primes.
Hence
\[
 \sum_p\mathbb E_{t;\,p\notin I}Q_{I,p}
          \ll (-\partial_\beta\mathcal P(t,\beta))/\log P .
\]
Hölder over the actual insertion index and the palette law gives
\[
 \partial_t\varphi
   \ll M P^{-\beta/2}
      + P^{-\beta/4} M^{3/4}(\log P)^{-1/4}
                          (-\partial_\beta\varphi)^{1/4}. \tag{3}
\]
This does handle the varying historical denominator, but
Young's inequality and a fixed allowed positive \(\beta\)
drift cost \(\asymp P^{1-\beta/3}/(\log P)^{4/3}\),
too large at the desired \(\beta\). An additional
\(P^{-1/16-\epsilon}\) on the centered primitive increment
in this exact \(Q_{I,p}\)-budget near \(\beta=3/4\) would
remove this endpoint obstruction. Neither (1) nor (2)
currently supplies it.
