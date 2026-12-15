# Weighted true smooth-divisor incidence for additive sums

2026-12-15 UTC · **Proved at the original frozen cutoff.**
This weights genuine nonzero shifts of the actual stocks. It
does not give the near-random \(Q^{-2/3}\) decay or the target
fourth moment.

Let \(y=(\log X)^{3/2}\) be frozen, \(X^\zeta\le T\le X^{1+o(1)}\)
with fixed \(\zeta>0\), and \(s\ge2\) fixed. Write
\(W_s(z)=\sum_{x_1+\cdots+x_s=z}\prod_i w_i(x_i)\),
where the \(w_i\ge0\) are supported on actual smooth integers
in \([1,T]\), with \(w_i\le T^{o(1)}\). For any fixed \(\kappa>0\)
and \(T^\kappa\le Q\le sT\),
\[
 \sum_{\substack{q\in[Q,yQ]\\P^+(q)\le y}}
  \sum_{\substack{z\ne z'\\q\mid z-z'}}
       W_s(z)W_s(z')\ll T^{2s/3-\epsilon_{\kappa,s}},
 \tag{1}
\]
for some fixed \(\epsilon_{\kappa,s}>0\).
Fixed slot signs are also allowed, with the same proof:
the support stays in an interval of length \(O_s(T)\);
the unweighted \(2s\)-root literal zero-shift count is still
a balanced \(s\)-versus-\(s\) equality.

## Proof

The total mass \(M\) is at most \(T^{s/3+o(1)}\). For each
literal residue class modulo \(q\le T\), fixing the other
\(s-1\) roots and applying the original smooth AP cap to
the remaining one gives residue mass at most
\(T^{s/3+o(1)}q^{-1/3}\). Write \(\eta_s>0\) for one strict
uniform saving in the proved original-cutoff
[higher moment](polylog-friable-energy-general-cutoff.md).
Dropping the subpower weights in the literal equality gives
\[
                 \sum_z W_s(z)^2
                     \ll T^{(2s-1)/3-\eta_s}.
 \tag{2}
\]
Shrink \(\eta_s\) to absorb the weight maxima.

Take \(m\ge2\) fixed with \(1/m<\kappa\); it suffices to treat
\(Q_0=T^{1/m}\). Indeed any nonzero difference possessing a
smooth divisor \(q\ge Q\) has a genuine smooth prefix in
\([Q_0,yQ_0]\), and at most \(T^{o(1)}\) actual divisors overall.
We may decrease the saving to absorb this factor.

Suppose the sum at \(Q_0\) is at least \(T^{2s/3-\delta}\)
for a sufficiently small fixed \(\delta>0\).
For each native modulus, keep only residue classes of
mass \(\ge T^{s/3}Q_0^{-1/3}T^{-3\delta}\).
The sum of squares of the dropped residues over all moduli is
\(\ll T^{2s/3-3\delta+o(1)}\), using
\(\#q\le Q_0^{1/3}T^{o(1)}\) and the total mass \(M\).
Including the physical diagonal in this heavy squared mass
is harmless for the lower estimate. By the residue mass cap,
the total weighted bank incidences in heavy classes are at
least \(T^{s/3-\delta-o(1)}Q_0^{1/3}\).
Retain only \(z\)'s belonging to at least
\(Q_0^{1/3}T^{-3\delta}\) such heavy banks; this removes
at most \(T^{s/3-3\delta+o(1)}Q_0^{1/3}\) incidences.
The remaining \(z\)-mass is at least
\(T^{s/3-\delta-o(1)}\).

Greedily fix \(m\) banks while retaining common weighted
mass. With earlier lcm \(D\), there are at most
\(Q_0^{1/3}T^{-4\delta+o(1)}\) possible next banks with
\(\gcd(D,q)>T^{12\delta}\): list divisors of the fixed
polynomial-height \(D\), then count genuine smooth
multiples in the bank. Each currently retained \(z\) still
has at least half its original \(Q_0^{1/3}T^{-3\delta}\)
heavy banks after these exclusions. Averaging over the
\(Q_0^{1/3}T^{o(1)}\) labels fixes a next admissible bank
keeping a \(T^{-3\delta-o(1)}\) fraction of the mass.
After \(m\) selections, the retained mass is at least
\(T^{s/3-(3m+1)\delta-o(1)}\).

Each selected modulus has at most
\(Q_0^{1/3}T^{3\delta+o(1)}\) heavy residue classes.
At most their product \(T^{1/3+3m\delta+o(1)}\)
residue tuples can occur, and each has at most
\(T^{12m\delta+o(1)}\) true lifts in the interval by the
literal lcm bound \(D\ge Q_0^m T^{-12m\delta}\).
Cauchy on the actual values therefore gives
\[
        \sum_z W_s(z)^2\ge
                 T^{(2s-1)/3-(21m+2)\delta-o(1)} .
\]
This contradicts (2) for sufficiently small fixed \(\delta\).
This proof uses heavy masses on the same weighted stock
and does not require a sumset energy argument on the
projected coordinates.

## Consequences and limitation

The same bound controls the sum of genuine nonzero \(2s\)-root
shifts whose smooth part exceeds \(yQ\). Their actual smooth
prefix supplies (1); it is not necessary to introduce a
uniform fake shift or recycle the zero shift. Equivalently,
the summed complete \(2s\)-th Fourier moment over smooth
\(q\)'s in a dyad is bounded by
\(Q^{1/3+o(1)} I_{2s}+T^{2s/3-\epsilon_{\kappa,s}}\).
The diagonal factor is exactly the actual number of labels
times \(\sum W_s^2\), if retained; with all \(w_i\) equal
this is \(\int|F|^{2s}\).
For \(s=1\), (2) has no saving and this particular proof
does not give the pair bound; the
[true pair inverse](polylog-friable-energy-smooth-gap-pairs.md)
uses a different additive-combinatorial contradiction.
Taking \(s=2\) lets one bound nonzero fourth-moment shifts
with large smooth part at every polynomial scale, not merely
the initial Bourgain marker scale. Neither a lower bound
transferring original excess into a paid shift class nor
a sufficient estimate for the rough-shift complement follows.

The [exact branch ledger](https://github.com/Su-long-ai/math/actions/runs/49597673564/job/152731988813)
verified eleven genuine weighted two-sum congruence banks, with
528 nonzero literal shift residues. This is a finite check of
the decomposition, not a test of the asymptotic inverse step.
