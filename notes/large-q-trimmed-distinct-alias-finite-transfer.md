# The four-distinct score term transfers with actual trimmed weights

This supplements the
[four-distinct score-alias reduction](large-q-four-distinct-score-alias-reduction.md).
One may retain the original \(q\)-dependent light root trims
throughout, and the **whole four-distinct signed integrand**
has the same bounded Fourier mass as the original fourth bank.
Thus its finite auxiliary transfer does not have a hidden
\(Q^3\) loss from heavy untrimmed parent cells. No estimate for
the true four-distinct coefficient is gained by the transfer.

Use \(M\asymp n^2\), \(P=n^a\), \(Q=n^b\), and actual light
\(p,q,pq\) root pools. For each retained \(p,q,i,j\) choose the
actual trimmed pools in p rows \(i,j\) that contain the true
bank endpoints; these pools may depend on \(q\).
On them put \(h_q=F_{i,q}\overline{F_{j,q}}-\widehat{
F_{i,q}\overline{F_{j,q}}}(0)\) and \(g_q=E_q h_q\), where
\(E_q\) projects onto scores divisible by \(q\).
This is a legitimate positive even-moment enlargement of
the true bank. All Fourier coefficients of \(h_q\), and of
the corresponding finite products that occur below, are
nonnegative. Coefficientwise they are at most those for the
common untrimmed \(p\)-parent \(h\) (with the exact zero
coefficient also removed). The \(q\) trim need not be fixed
across primes for this comparison.

In particular all the collision estimates of the earlier
note remain valid: for \(B_q=h_q^2\) or \(|h_q|^2\),
\[
 \sum_{p,q,i,j}q^{-2}\|E_q B_q\|_2^2
       \ll M^\eta[(T+Pn^2)/Q^2+n^4/(P Q)]
\]
when the common \(p\)-parents are light, or with
\(n^4P/Q\) for untrimmed parents. Indeed for the nonzero
frequencies use coefficient domination to a common \(p\)-parent
and then charge the true nonzero divisor \(q\); use the
parent's \(\|h\|_2^2\) for the zero coefficient.
The \(3,1\) collision similarly has no zero frequency
on its singleton and is bounded using the same common
nonnegative products. Hence the old inclusion-exclusion
and Young bound isolates the four-distinct remainder
with the **actual trimmed** \(q\)-dependent \(h_q\).

## Fourier mass of the signed remainder

For every fixed signed group of \(s\) factors, let
\(A_{s,q}\) be the Fourier \(\ell^1\) mass of its
polynomial \(E_q(h_q^{s_+}\overline{h_q}^{\,s_-})\),
where \(s_++s_-=s\), \(1\le s\le4\).
Enlarge this count to all underlying actual root pairs if
needed. It consists of \(2s\) actual roots in specified
light \(p\)-rows, with their signed score total zero
modulo \(q\). Fix the first \(2s-1\) roots. Then the
last cubic score is in one prescribed residue class
modulo \(q\), so the last actual root lies in at most
three \(q\)-classes, by the nonzero polynomial root bound;
omit primes on which the cubic becomes constant.
Its already fixed \(p\)-row leaves at most
\(O(M^\eta n/(P Q))\) actual choices by the true \(p q\)-light
cap. Thus, uniformly in the specified signs,
\[
                      A_{s,q}\ll M^\eta (n/P)^{2s}/Q.
\]
This applies to the full nonnegative coefficient sum;
there is no pointwise off-grid bound in the argument.

Expand the signed four-distinct integrand by inclusion-
exclusion over the six pairwise equalities of alias indices.
Every resulting unrestricted partition term has some
\(j\) groups of sizes \(s_1+\cdots+s_j=4\).
The normalized factor from the \(q\)-indices is \(q^{j-4}\),
and the term is a product of the \(j\) projected signed
group polynomials. Its Fourier \(\ell^1\)-mass is therefore
\[
 O\!\left(M^\eta q^{j-4}(n/P)^8/Q^j\right)
      =O\!\left(M^\eta n^8/(P^8 Q^4)\right).
\]
The same bound holds for their finitely many signed
linear combination, the actual four-distinct integrand.
In particular its raw mass is of order at most \(W^4\),
where \(W=n^2/(P^2Q)\), despite the much larger raw mass
of the unprojected \(h_q\).

Sum over all true \(p,q,i,j\) to get
\(O(M^\eta n^8/(P^5Q^3))\) total Fourier \(\ell^1\)-mass.
The nonzero actual frequencies have fixed polynomial
height. For independent primes \(r\asymp R\), all
translated normalized grid samples of this genuine
signed integrand thus have mean error at most
\[
                    O\!\left(M^\eta n^8/(P^5Q^3R)\right)
\]
after averaging \(r\), by the exact nonzero-defect divisor
bound. This is below
\(n^{6+2\delta}/(P^5Q^4)\) by a fixed power when
\(R\ge n^{2+b-2\delta+\xi}\) with a fixed strict margin.
The same proof covers each collision partition separately.
One must keep the actual scalar zero coefficient in this
transfer; no cancellation of the four-distinct signed
term itself follows merely because the auxiliary aliases
are negligible.

## A signed classical-minor sample for at least one common shift

For a fixed \(\rho>0\), take the actual reduced rational
arcs of denominators at most \(L_0\le n^{3-\rho}\),
with radii \(cL_0/(\ell M^3)\) at denominator \(\ell\).
The arcs are disjoint by rational separation, and their
total measure is \(\mu=O(L_0^2/M^3)=o(1)\).
As in the [signed real grid cut](large-q-hexagon-off-native-grid-transfer.md#2-arbitrary-denominator-bands-on-the-real-torus),
every nonzero Fourier coefficient of this **exact union
indicator** is \(O(M^\eta L_0/M^3)\).
Testing the signed four-distinct integrand with it
therefore gives signed major mass
\[
        \mu\mathcal D+ O\!\left(
                    M^\eta n^8 L_0/(P^5Q^3 M^3)\right).
\]
The error divided by the fourth benchmark
\(n^{6+2\delta}/(P^5Q^4)\) is
\(O(M^\eta n^{2-2\delta} Q L_0/M^3)=o(1)\)
with a fixed margin. This uses the actual indicator,
not an absolute majorant for a signed quantity.

For nearly every independent auxiliary prime in the
preceding range, the whole signed grid sample uniformly
in the common translate \(\theta\) is
\(\mathcal D+o(n^{6+2\delta}/(P^5Q^4))\).
At any such fixed prime, average its signed major sample
over \(\theta\) on the torus; that average is exactly the
continuous signed major mass just estimated. Hence there
is at least one common shift \(\theta_r\) whose signed
major sample is no larger than that average. At that shift,
the sample on the **actual classical-minor complement**
is at least
\[
               (1-\mu)\mathcal D
                         -o\bigl(n^{6+2\delta}/(P^5Q^4)\bigr).
\]
In particular a positive excessive \(\mathcal D\) is
carried to a real minor sample for at least one translate
at nearly every auxiliary prime. This is not a statement
about every translate for the sharp classical mask, nor a
bound for its absolute contribution.
