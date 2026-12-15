# Feeding the true gap inverse bound back into the fourth moment

2026-12-15 UTC · **A strict unconditional amplification at the
original \((\log X)^{3/2}\) cutoff.**
This is still short of \(X^{3/4-\delta}\). All constants in the
external exponential-sum input remain implicit.

Fix the same Bourgain constants \((k,\gamma,\tau)\) as in the
[native-height fourth-root receiver](polylog-friable-energy-general-cutoff.md#5-sharp-native-height-margin-with-the-same-weighted-transfer),
with \(\alpha=1/3\), \(0<\gamma<\alpha\), and
\(\theta_*=\min(1,\alpha/(k\gamma))\). In that input
\(\tau\le\gamma<1/3\). The previous direct product-supremum/AP
estimate with those constants permitted any saving below
\(\theta_*\tau\). Here the
[true gap-pair inverse theorem](polylog-friable-energy-smooth-gap-pairs.md)
makes the saving strictly larger for the same constants.
The comparison is to this direct fourth-moment recipe; it is
not a claimed literature priority or a comparison with every
higher-moment interpolation.

## 1. Complete second moment over actual conductors

Write \(T\) for a genuine largest-root dyad. Choose the
ordinary integer mark of the largest root in
\([Q,yQ]\), \(Q=T^\nu\), with fixed \(0<\nu<\theta_*\).
Here the mark is itself a genuine smooth divisor; no arbitrary
ordinary-prime substitution is made. The other three original
roots are covered by the same positive true product stock
as in the previous receiver, with exponential polynomial
\(P\), support height \(H=T^{1+o(1)}\), total mass
\(V=T^{1/3+o(1)}\), and each weight \(T^{o(1)}\).
Keep the smooth cutoff fixed. A marked equality gives a
true three-root additive congruence modulo the mark.
Only in bounding this congruence do we drop the rest of
the largest root, which was uniquely determined by the
other three roots.

Group the actual additive conductors in a dyad \(D\).
A fixed \(d\asymp D\) can divide at most
\(T^{o(1)}(Q/D)^{1/3}\) actual marks, by counting their
actual smooth cofactors (with subpower endpoint slacks).
For the dyadic bank of possible smooth \(d\)'s, precisely
\[
 \sum_d\frac1d\sum_{j\bmod d}|P(j/d)|^2
  = \sum_d\sum_{n,m}w(n)w(m)\mathbf1_{d\mid n-m}.
\]
Its ordinary zero difference costs
\(T^{1/3+o(1)}D^{1/3}\). Its nonzero part, by the weighted
version of the inverse bound (the weights are only
\(T^{o(1)}\)), is \(\ll T^{2/3-c_\kappa\eta+o(1)}\)
uniformly for \(D\ge T^\kappa\) if an existing uniform
energy saving \(\eta>0\) is available. Indeed the proof
of the inverse bound converts a loss \(\epsilon\) in the
pair exponent into at most \(O_m(\epsilon)\) in the
energy exponent. Choose one fixed \(m\) depending on the
fixed lower scale \(\kappa\), then use a sufficiently
small fixed multiple of \(\eta\) for \(\epsilon\).
This is applied up to height \(H\) with the same fixed
cutoff. All statements are uniform for \(T\ge X^\zeta\)
with fixed \(\zeta>0\), where \(y\) is a fixed multiple
at most of \((\log H)^{3/2}\). The constant \(c_\kappa\)
can be decreased, independently of the application,
so \(0<c_\kappa<1\).

For \(D\ge T^\kappa\) the same weighted Bourgain estimate
bounds **one** remaining primitive Fourier factor by
\(T^{1/3+o(1)}D^{-\tau}\). Apply it before enlarging the other
two factors to their positive complete second moment.
Including the count of actual marks and the original
normalization \(1/q\), this conductor dyad costs at most
\[
 T^{1/3+o(1)} Q^{-2/3}D^{2/3-\tau}
   \left(T^{1/3}D^{1/3}+T^{2/3-c_\kappa\eta}\right).                \tag{1}
\]
There is no splitting into an independent real shift; these
are the same actual positive product coefficients at each
rational point, and the complete second moment is an
identity on the same weighted stock.

## 2. Bootstrap and strict improvement

Both \(D\) powers in (1) are increasing because
\(\tau<1/3\). The two costs at \(D\le Q T^{o(1)}\)
are at most \(T^{2/3+\nu/3-\nu\tau+o(1)}\) and
\(T^{1-\nu\tau-c_\kappa\eta+o(1)}\).
For \(D<T^\kappa\) the trivial divisor bound on nonzero
integer differences, together with the same physical
diagonal and the trivial remaining supremum, gives
\(T^{1-(2/3)(\nu-\kappa)+o(1)}\).
Take logarithmically many conductor bins and largest
root dyads; the very short largest-root dyads are treated
by the literal three-free-roots count. Hence any fixed
saving smaller than
\[
 \boxed{\
  \min\big\{\nu\tau+c_\kappa\eta,\ 
              (2/3)(\nu-\kappa),\
              1/3-\nu/3+\nu\tau\big\}
       \quad}
\]
is valid for the full unweighted energy.

For strictness, fix \(\kappa=\theta_*/8\) and a positive
saving \(\eta<\theta_*\tau\) from the old result, for example
half its limiting value. Then take \(\nu<\theta_*\)
sufficiently close to \(\theta_*\). The first term exceeds
\(\theta_*\tau\) by the positive inverse gain. The small
conductor cap exceeds it since \(\tau<1/3\).
For the diagonal cap, if \(\theta_*<1\), use its
positive limiting margin \((1-\theta_*)/3\); if
\(\theta_*=1\), the cap minus \(\tau\) is exactly
\((1-\nu)(1/3-\tau)>0\). Thus all three exceed the
previous direct limiting value and one obtains a
strictly stronger unconditional saving at this cutoff.

The resulting estimate may be reinserted a fixed number of
times; the shrinking exponent applies with the same cutoff
on the largest-root and positive product heights.
The gain constant from the inverse energy argument is
small. This is not a convergence argument to the exponent
\(3/4\), and it does not infer the near-random pair estimate
\(T^{2/3+o(1)}Q^{-2/3}\).

## 3. A separate literal triple consequence

The smooth-gap pair inverse also implies a fixed-power
saving for actual \(a-b=h>0\) with all three integers
\(y\)-smooth. For \(h\ge T^{1/2}\) its whole smooth part
is at least \(T^{1/2}\), so use that inverse bound.
For \(h<T^{1/2}\), choose the true first endpoint and
use the AP cap in the literal interval of length
\(T^{1/2}\) for the other endpoint. This costs
\(T^{1/3+1/6+o(1)}\), and the difference is determined.
Thus the total is \(O(T^{2/3-\epsilon_0})\) for some
fixed \(\epsilon_0>0\). This is not an asymptotic
formula for primitive or unweighted \(abc\) triples.
