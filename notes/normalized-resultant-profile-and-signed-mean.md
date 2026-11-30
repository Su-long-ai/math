# Fourth-scale normalized resultant profiles and a direct signed mean

The full scalar eighth moment remains open. This note first proves an
exact absolute cut for the true **normalized** resultant, which removes
the variance deficit that existed for a plain cofactor label. It then
gives a dominant-prime signed extraction on that normalized label with
no artificial shear or displacement of the integer slope.

Use the fixed integrally depressed cubic \(f(X)=X^3+kX\) on the actual
one-sign injective positive tail, with \(A\) its actual root set,
\(|A|=n\). Coordinates and integer heights are polynomial in \(M\).
For each true ordered chord put \(h=X-Y,\ S=X+Y,\ C=(h^2+3S^2)/4+k\),
and \(V=hC=f(X)-f(Y)\). Consider one original scalar four-root
block \(V_1-V_2=d\), and let
\[
 r=(x_2-x_1)(y_2-y_1).
\]
On nonzero original gaps this is exactly \(R/(h_1h_2)\);
the product itself also makes sense without division. Re-pair the
**actual** roots as \((x_1,x_2),(y_2,y_1)\), of signed lengths
\(u=x_1-x_2,\ v=y_2-y_1\) and respective endpoint sums \(S_u,S_v\).
Then
\[
         r=-uv,\qquad
         4d=u^3+v^3+4k(u+v)+3(u S_u^2+v S_v^2).         \tag{1}
\]
Both exact signed lengths are nonzero when \(r\ne0\).
All counts below preserve these actual endpoints.

## 1. Fourth scale, without fixing the rest of the resultant

Call the re-paired block resonant if
\(u S_u^2+v S_v^2=0\). There are only
\(O_{P,\eta}(M^\eta n^2)\) such blocks with \(r\ne0\):
choose the first re-paired chord in \(n^2\) ways; the other
nonzero exact product \(v S_v^2=-u S_u^2\) fixes \(v\)
up to divisors and \(S_v^2\) thereafter. Both positive endpoint
sums are nonzero. At any exact signed subtotal, the other
independent two-chord block has at most
\(O_{P,\eta}(M^\eta n^2)\) actual representations by the
binary difference divisor bound, including zero slots separately.
Consequently any appearance of such a resonant block in the scalar
eighth collision has absolute \(O_{P,\eta}(M^\eta n^4)\) cost.

Off this prunable family, at each supplied **exact** pair
\((d,r)\) with \(r\ne0\) the block has only
\(O_{P,\eta}(M^\eta)\) actual lifts. The signed divisor choices of
\(r=-uv\) fix \((u,v)\). The remaining equation (1) is a genuine
binary quadratic norm with nonzero target. Multiply by \(u\) and
extract the square part of the integer \(uv\); the resulting
coefficient-uniform norm estimate gives only divisor-sized
integer \((S_u,S_v)\) in the physical range. A split norm factors
as a difference of squares. A degree or norm-zero exception is
not being hidden here.

In particular, for the true exact table \(m_d(r)\) of the
nonresonant normalized blocks, one has
\[
                \sum_{d,r}m_d(r)^2\ll_{P,\eta}M^\eta n^4. \tag{2}
\]
Zero \(r\) means a repeated root in one of the two genuinely
re-paired positions, and costs at most the usual fifth scale
in the full collision. Thus equal **normalized** resultants
are fourth scale on distinct roots, as are fixed differences
\(r_1-r_2\) and any subpower list of their integer translates.
This does not say that arbitrary \(r_1\ne r_2\) collisions or
true \(R\ne R'\) collisions are fourth scale. It is an
independent finer row than merely knowing both \(R\)'s
have the same exact value.

More generally at each exact \(d\) one may supply a list of at
most \(J\) nonzero curves \(F_d(r,r')=0\) of fixed bounded degree.
Their total cost is \(O(M^\eta(J+1)n^4)\).
For each first block, a nonzero specialization of \(F_d\) in
\(r'\) supplies only boundedly many \(r'\). Specializations that
are identically zero occur at only boundedly many exceptional \(r\)'s
for each \(d\) (use any nonzero coefficient polynomial);
each then has divisor-many first blocks, and the total raw mass of
all second blocks as \(d\) varies is at most \(n^4\).
Likewise the branches on which one reduced normalized cofactor
is at most \(K\), i.e.
\[
         \min(|r|,|r'|)/\gcd(|r|,|r'|)\le K,
\]
cost \(O(M^\eta K n^4)\): at fixed first \(r\), the other
is a signed divisor of \(r\) times one of \(K\) small cofactors,
after switching sides if necessary. These last choices may be
made using the genuine first block, not an ambient volume.

The resonant deletion is necessary for a universal pointwise
fixed-\((d,r)\) count. For pure cubes take \(u=-2,v=8\),
\(S_u=4m,S_v=2m\). On all large positive \(m\), the four
actual roots are distinct, \(r=16,d=126\) are fixed, and
\(u S_u^2+v S_v^2=0\). This is only a linear family in one
fixed row, whose mixed absolute budget was already removed.
The [exact finite regression](../experiments/normalized_resultant_profile_checks.py)
checks the actual re-pairing, this resonance, and the shared-bank
signed count, not any asymptotic bound.

## 2. Direct real signed normalized-resultant tag

Use the common **original** subtotal
\(d=V_1-V_2=V_4-V_s\), nonzero. Let \(r\) be the genuine
normalized resultant of block \(1,2\).
Write \(r'= (x_4-x_s)(y_4-y_s)\) for the other one,
and on that block put \(H=x_4-x_s\), a **true factor
of \(r'\)**. This is an ordinary length of a re-paired chord;
its companion has length \(y_s-y_4\) and their scores sum to \(d\).
Keep both blocks nonresonant and \(rr'H\ne0\); repeats and \(d=0\)
cost the usual fifth and fourth scales respectively. This notation
does not use the crossed subtotal \(D\) of the Gaussian construction.

For fixed \(d\), let the true inner \(r\)-profile be \(m_d(r)\).
Let \(b_d(H)\) be the true outer count with that ordinary gap and
exact \(d\); it is dominated by the ordinary gap profile of
[the additive-large-sieve proof](dominant-prime-actual-gap-profile-mean.md).
Thus it has exact squared norm \(O(M^\eta n^4)\) and physical
support length \(O_P(M)\). Both sides have equal total
weights at fixed \(d\): they are the same actual two-chord
block distribution, up to re-pairing then observing a different
label. Let \(J\) be their paired exact mass. At a fixed density
\(M\asymp n^2\) with \(T\ge n^{5+\delta}\), this is \(T-o(T)\).
The shared restrictions can also be placed in symmetric banks.

At each \(p\sim P_0\), match the actual units by
\(H=d/r\) over \(\mathbb F_p\), with \(p\nmid d\).
The inner centered squared variance summed over \(p,d\) is
\(O(M^\eta[P_0 n^4+J])\). Indeed equal exact \(r\)'s use
(2); for two different exact \(r\)'s, \(p\) divides the
nonzero polynomial-height difference, with only boundedly
many prime labels in a fixed positive-power band. The
remaining squared total weights are at most \(J\).
The outer ordinary centered variance is
\(O(M^\eta(M+P_0^2)n^4/P_0)\) by the actual additive large sieve.
Restriction to units and recentering lower these variances.
Cauchy and the permutation yield the harmonic principal term
\(J\sum_p(p-1)^{-1}\) up to the square root of the product
of both variance budgets. Unit-pruning loss in the principal
term is only \(O(J/P_0)\) since \(d r H\ne0\) has bounded prime
labels. If \(P_0=n^{1+\kappa}\) with \(\kappa<\delta\), the
error is power-smaller than \(T/\log n\).

The aligned mark is
\[
                             p\mid t,\qquad t=d-Hr.       \tag{3}
\]
Each exact \(t\) costs only \(O(M^\eta n^4)\): choose
the two actual outer chords, which fix \(d,H\ne0\), then
supply the exact \(r=(d-t)/H\) and use the fixed \((d,r)\)
upper. Thus exact \(t=0\) costs \(O(M^\eta P_0 n^4)\)
even when subtracted once per test prime. All true tuples
with \(t\ne0\) have bounded prime labels, so the full public
predicate exceptions can be trimmed after summing \(p\).
The resulting count on the original distinct-root
nondegenerate branch is \(\gg T/\log n\).
The label (3) is a genuine nonzero normalized-resultant
comparison, not the cofactor/discriminant from a different
parametrization.

## 3. Shared banks for the two **true** normalized resultants

For fixed \(q\) one may also require \(r\equiv r'\pmod q\).
Bank both sides at exact \(d\) by their respective actual
normalized resultant residues. Their total weights are
identical; summing the squares of the totals gives a mass
\(J_q\ge (T-O(M^\eta n^5))/q\) by Cauchy.
The two exact square functions only improve upon this
nonnegative bank split. The inner modular unequal-label
charge over \(p\) is at most the **same-bank** squared total
\(J_q\). The outer ordinary squared variance remains at most
\(M^\eta P_0 n^4\) at \(P_0\ge n\).
Thus the signed error relative to its harmonic main is
negligible once \(\kappa+b<\delta\) for \(q\asymp n^b\).
Trim the exact \(r=r'\) diagonal at absolute fourth scale;
after summing \(p\), all remaining exceptions are still
negligible relative to \(T/(q\log n)\).
Summing the additional independent \(q\) labels with
\(r-r'\ne0\) proves an aggregate
\(\gg T/(\log n)^2\) of genuine labelled tuples with
\[
              p\mid d-Hr,\qquad q\mid r-r',\qquad
                    (d-Hr)(r-r')\ne0.
\]
These are two different integer tags. This direct normalized
mark is more efficient than imposing general \(R-R'\) through
crossed four-residue banks, but it is arithmetically distinct.

## 4. An actual square pitch on the first normalized tag

Instead of §3, take a prime \(q\asymp n^b\) and require
both actual pairs \((x_1,x_2)\) and \((y_2,y_1)\) to be
internal to residue classes modulo \(q\). Thus \(q^2\mid r\)
and \(q\mid d\). The initial scalar mass before trimming is
\(\int |F|^4(\sum_a|F_{A_a}|^2)^2\ge T/q^2\).
For typical \(q\) it remains \(\gg T/q^2\) after the
specified pruning: each repeated-root or other excluded
exact tuple at nonzero \(d\) has bounded \(q\)-labels
since \(q\mid d\). Their true counts are at the fifth
scale; summing over \(q\) then gives \(O(M^\eta n^5/q)\)
for a positive proportion of \(q\)'s, while \(d=0\)
is fourth scale uniformly. The same average applies to
nonresonant tuples with a fixed zero tag \(t=0\) at
the fourth scale, giving \(O(M^\eta n^4/q)\) typically.

Only the **first** block is \(q\)-restricted.
At each exact \(d\), its total is no larger than the
nonresonant outer total in §2, since the underlying
distributions were the same and only the first was restricted.
Consequently the modular unequal-\(r\) part of the inner
variance may still be charged to the actual paired mass
\(J_q\) rather than \(T\). For typical \(q\), the first
exact squared norm is \(\ll M^\eta n^4/q^2\): by the
uniform fixed \((d,r)\) multiplicity it suffices to count
actual first blocks, and each has two actual nonzero \(q\)
gaps; there are \(O(M^\eta n^2/q)\) such pairs across
the entire input by averaging actual prime divisors.
The outer exact squared norm restricted to \(q\mid d\ne0\)
is \(\ll M^\eta n^4/q\) typically, by the same divisor
average on the exact \(d\)'s. All typical bounds can
be met simultaneously by Markov with large constants.

It follows that the inner/outer centered variance budgets
are \(O(M^\eta[P_0 n^4/q^2+J_q])\) and
\(O(M^\eta P_0 n^4/q)\), respectively.
They suffice for principal \(J_q/\log n\) and
zero-tag/repeat removal if \(\kappa+b<\delta\).
There are \(\gg T/(q^2\log n)\) true labelled survivors
for each good \(q\), with
\[
             q^2\mid r,\qquad p q\mid (d-Hr)\ne0 .
\]
In particular the product of the square-pitched normalized
modulus and the independent signed-test prime can exceed
\(n^{1+\delta}\), though the actual pitch on the *same* signed
tag is only \(pq\). Summing the typical \(q\)'s costs one
factor \(q\) relative to \(T\), in addition to logarithms.

The joint analytic inverse is exact at the stated scales.
What remains is an upper on the true nonzero normalized
tag distribution (or on coefficients forcing actual
resultant relations), rather than a proof of the full
scalar cubic bound. Congruences in these tags should not
be read as exact small lists.
