# A short actual-gap shear family for the cofactor signed mean

This gives a genuine positive signed-prime average on most members of a
short, common family of **cofactor** shears, using the actual inner
cofactor difference. It does not control the unperturbed slope
\(\lambda=0\), nor the upper count of modular survivors.

Use the coordinates and notation in
[the ordinary-gap profile bound](dominant-prime-actual-gap-profile-mean.md).
We may work on the fixed tail where nonzero gaps have nonzero scores
and the actual cofactor \(C_i\) is positive. A bounded head costs \(O_{P,\eta}(M^\eta n^5)\) true tuples:
fix one head root in its specified slot; its other seven root
slots are bounded by the shifted moment
\(\int |F|^7\le n^3\int|F|^4\ll M^\eta n^5\).
Here \(1,2,s,4\) are the four
actual chord roles with \(d=V_1-V_2=V_4-V_s\).
There is **no** endpoint-congruence test between the first two chords.
Use their actual labels
\[
       L=h_1,\quad H=h_s,\quad C=C_1-C_2,\qquad
       t_\lambda=d-H(C+\lambda L),\qquad dLH\ne0 .
\]
All coefficient and integer heights below are polynomial in \(M\).
Put \(T=\int|F|^8\).

## 1. The exact joint norm uses the two retained labels

Let \(U_d(C,L)\) count the genuine ordered inner two-chord
configurations at \((d,C,L)\), and \(B_d(H)\) be the outer
ordinary-gap profile. The new inner label pair does not lose a
factor \(n\) in the diagonal:
\[
 \sum_{d,C,L}U_d(C,L)^2
 \le\sum_{d,L}\left(\sum_C U_d(C,L)\right)^2
 \ll_{P,\eta}M^\eta n^4,\qquad
 \sum_{d,H}B_d(H)^2\ll_{P,\eta}M^\eta n^4.                 \tag{1}
\]
Indeed the first marginalized label is the *ordinary gap*, whose
square-function proof is already available. No such conclusion is
assumed for the marginal in \(C\) alone. In addition
\(\sum_d (\sum_{C,L}U_d(C,L))^2\le T\) by dropping all inner
marks. Let \(J=\sum_{d,C,L,H}U_d(C,L)B_d(H)\) on the stated
nonzero branches. Then \(0\le T-J\ll M^\eta n^5\) by the
usual equal-score pairs and repeated-root removals.

For \(p\sim P_0\), let \(u_{d,p}(c,l)\) be the actual inner
residue table at \((C,L)\) and let \(m_{d,p}^\lambda(a)\)
be its pushforward under \(a=c+\lambda l\). Let \(U_{d,\mathrm{tot}}\)
be its exact mass. The full finite-field slope sum satisfies
\[
 \sum_{\lambda\bmod p}\ \sum_{a\bmod p}
       |m_{d,p}^\lambda(a)-U_{d,\mathrm{tot}}/p|^2
    =p\sum_{c,l}u_{d,p}(c,l)^2
           -\sum_l\left(\sum_c u_{d,p}(c,l)\right)^2.      \tag{2}
\]
For each ordered pair of residue points with different \(l\)'s
there is exactly one slope aligning them. Equal \(l\) and
unequal \(c\) give none, and equal both give all \(p\)
slopes. Subtract the constant square for all slopes; this
is exactly (2), with nonnegative left side.

The sum over \(p,d\) of the first collision norm
\(\sum_{c,l}u_{d,p}(c,l)^2\) is
\[
                       \ll_P M^\eta P_0 n^4+
                             \frac{\log(2M)}{\log(2P_0)}T. \tag{3}
\]
An exact joint coincidence is charged to (1) at each prime.
Any different pair of exact labels but with exact common \(d\)
is charged to a prime divisor of at least one fixed nonzero
polynomial-height difference (in \(C\) or \(L\)), hence to boundedly
many primes at a fixed power scale. Dropping the joint label
requirement for these pairs costs at most \(T\).
This avoids a large-sieve ambient length \(M^2\) in the cofactor.

## 2. Averaging only a sublinear family of slopes

Choose any common fixed set \(\Lambda\) of \(K\) actual integers
with pairwise distinct residues at every considered prime, and
polynomial height. For example any \(K\)-element subset of
\([0,K-1]\) with \(K<P_0\) works. The entire set may be selected
after seeing \(A\), but it does not depend on the individual
prime or collision. Write \(S_{\mathcal P}=\sum_{p\sim P_0}(p-1)^{-1}\)
for a fixed band (or fixed positive-density subset of it).
Use the unit matching \(a\leftrightarrow d/a\) between \(a=C+\lambda L\)
and \(H\), discarding \(p\mid d\).
The mean **absolute** centered error over \(\lambda\in\Lambda\),
even when summed in absolute value over \(p,d\), is bounded by
\[
 O_{P,\eta}\left(
 M^\eta n^2
 \sqrt{\frac{M+P_0^2}{K}
          \left(P_0n^4+
                \frac{\log(2M)}{\log(2P_0)}T\right)}
          \right).                                     \tag{4}
\]
Indeed (2)–(3) bound the aggregate inner squared variance
over the \(K\) chosen slopes, normalized by \(1/K\), by
\[
 O\left(\frac{P_0}{K}\left(M^\eta P_0 n^4+
                   \frac{\log(2M)}{\log(2P_0)}T\right)\right).
\]
The outer length variance is
\(O(M^\eta (M+P_0^2)n^4/P_0)\) by the actual ordinary large sieve.
Unit restriction and recentering only decrease either variance,
and Cauchy on the two centered profiles proves (4).
Using all \(p\) possible slopes would have been trivial by
inverting one congruence. The point is that \(K\) can be a fixed
power **smaller** than \(P_0\).

For the principal term the only exact deletion specific to these
shears is \(C+\lambda L=0\). With true \(L\ne0\), each tuple loses
at most one \(\lambda\in\Lambda\), so its contribution to the
mean principal loss is at most \(J S_{\mathcal P}/K\).
For nonzero \(C+\lambda L\), the other losses (zero mod \(p\) of
\(dH(C+\lambda L)\)) cost
\(O(J\log(2M)/(P_0\log(2P_0)))\) for each \(\lambda\),
by a divisor count for each genuine tuple. Both errors are
negligible for the parameters below.

### All fixed exact shear tags are fourth scale

Uniformly for each exact integer \(t\) and any polynomial-height
\(\lambda\),
\[
       \#\{\text{actual exact collisions};\ t_\lambda=t\}
                     \ll_{P,\eta}M^\eta n^4               \tag{5}
\]
on the stated nonzero \(d,L,H\) branch. Write the tag as
\[
        (h_1-H)C_1-\lambda Hh_1-(h_2-H)C_2=t.
\]
When \(V_4\ne0\), fix \(s\) and the first true chord with
\(n^4\) choices. A prescribed nonzero second row
\((h_2-H)C_2\) is divisor-sized, then \(V_4\) is fixed nonzero.
If that row is zero, it forces \(h_2=H\) on the positive
cofactor tail. Now
\[
        (h_1-H)(C_1-\lambda H)=t+\lambda H^2 .
\]
For a nonzero right side there are divisor-many first chords
for each \(s\) by fixing both \(h_1,C_1\). At zero, the union of
the fixed gap \(h_1=H\) and fixed cofactor \(C_1=\lambda H\)
has \(O(M^\eta n)\) actual first chords; the second fixed-gap
chord costs at most \(n\). This is still fourth scale after
fixing the true \(s\).

If \(V_4=0\), \(d=-V_s\ne0\). If \(V_2=0\) as well the
first score is \(-V_s\) and there are divisor-many first
chords per \(s\), with each zero-score slot costing at most
\(n\). Otherwise
\[
 C_2=C_1+C_s+\lambda h_1+t/H,\qquad h_1C_1-h_2 C_2=-V_s.
\]
Here \(H\mid t\) is necessary. For fixed true \(s\), the first
equation is a mark \(F(h_1,C_1,C_2)=0\) of
[the adaptive cofactor cut](adaptive-gap-cofactor-hypersurface.md#1-a-general-three-label-cut-with-a-computable-boundary-test),
with boundary Laurent polynomial
\(-S/h_1-C_s-\lambda h_1-t/H\) at \(S=-V_s\ne0\).
It is not the zero Laurent polynomial, by the inverse-power term.
Orient the second chord oppositely to use that cut. Its proof
gives \(O(M^\eta n)\) completions of the first two chords
after fixing \(s\); the zero-score fourth chord still costs at
most \(n\). This proves (5).

### Quantitative conclusion

Suppose \(M\asymp n^2,\ T\ge n^{5+\delta}\), \(0<\delta<1\),
\(P_0\asymp n^{1+\kappa}\), \(0<\kappa<\delta\).
Fix \(\tau>0\) with \(\kappa+\tau<\delta\), and take
\(K\asymp n^{1+2\kappa-\delta+\tau}\).
Then \(K<P_0\) and (4) is power-smaller than
\(T S_{\mathcal P}\). The same holds for the mean principal
loss. By Markov a proportion \(1-O(n^{-c})\) of \(\Lambda\),
for some \(c>0\) after rescaling \(M^\eta\), therefore produce
\[
 \sum_{p\sim P_0}
   \#\{\text{actual collisions, all eight distinct};
                     0\ne t_\lambda\equiv0\bmod p\}
                           \gg T/\log(2n).                \tag{6}
\]
Here the exact \(t_\lambda=0\) branch costs
\(O(M^\eta P_0 n^4)\) by (5); the distinct-root restriction
is applied after summing prime labels of each nonzero exact
tag. More generally one may retain the full
[public nondegenerate predicate](exact-cubic-cut-and-complement.md):
its discarded exact tuples cost \(O(M^\eta n^5)\) globally,
and each has only boundedly many prime labels on the nonzero
tag for each fixed \(\lambda\).

## 3. A single metrically tiny rational shear

A different unconditional singleton is available if “tiny” is
measured in physical real size rather than by a small integer
coefficient. Fix a power of two \(B>2\max|HL|\), and \(B>C_P M^2\), with the constant
large enough, and replace the residue label by
\[
                   W=BC+L,\qquad
                   \tau=B(d-HC)-HL .
\]
This is the integer clearing of \(\lambda=1/B\). Because
\(|L-L'|<B\), equality \(W=W'\) forces both exact labels to
agree. Since \(L\ne0\) and \(|L|<B\), also \(W\ne0\). And
\(0<|HL|<B\) makes \(\tau\ne0\) automatically. Thus the exact
inner profile squared norm for this *single* \(W\) is fourth scale.
Modulo odd primes \(B\) is a unit; the match is
\(W H\equiv B d\pmod p\). The sum of its inner modular
variances is \(O(M^\eta P_0n^4+T)\) at a fixed
power-size band: distinct exact \(W\)'s are charged to
prime divisors of \(W-W'\) as in (3).
Cauchy with the actual outer length variance now gives
\[
          O\bigl(M^\eta\sqrt{P_0n^4(P_0n^4+T)}\bigr)
\]
for the centered signed error at \(M\asymp n^2,\ P_0\ge n\).
It is negligible at \(P_0=n^{1+\kappa}\) with \(\kappa<\delta\)
as above. This proves (6) for the one integer-cleared tag
\(\tau\), up to the same finitely many unit removals and all
public-predicate exclusions. In fact every fixed exact \(\tau\)
costs only \(O(M^\eta n^2)\) on the further branch \(h_2\ne H\)
with all eight roots distinct. The size bound \(|HL|<B/2\)
makes \(\tau=B u-v\) uniquely specify the true integers
\(u=d-HC,\ v=HL\). The fixed nonzero \(v\) then determines
the signed pair of lengths \(h_1,H\) up to divisor-many choices.
Choose the actual \(1,s\) in at most \(n^2\) ways. Their known
\(u\) prescribes a **nonzero** second row \((h_2-H)C_2\),
which is divisor-sized, and the exact nonzero fourth score
is then determined. The omitted branch \(h_2=H\) has only
\(O(M^\eta n^4)\) actual tuples unconditionally: after exposing
\(1,4\), \(V_2-V_s=V_1-V_4\) is a prescribed same-gap score
difference, and (1) of the ordinary-gap note bounds the
nonzero difference by divisor-many lifts across all gaps.
For zero difference, this is just bounded same-gap repeated
scores and a scalar fourth moment on \(1,4\).
As \(\tau\ne0\), removing that family after prime averaging
has only bounded prime-label multiplicity.
[Quadratic algebraic slopes](gaussian-cofactor-singleton.md)
supply the same fixed-norm budget without a large rational
denominator. A single large integer slope
\(|\lambda|>2\max|C|\) has similar exact injectivity upon
reversing the roles of \(C,L\).
Neither variant is an estimate for \(\lambda=0\): its real
nearness does not give modular nearness, since \(B^{-1}\bmod p\)
can be arbitrary.

## 4. Two fixed small slopes with excess above one third

For a different small-integer variant, partition the *actual
inner* table into light and heavy exact cofactor rows. Put
\(w_d(C)=\sum_L U_d(C,L)\), \(m_d=\sum_C w_d(C)\).
Take a threshold \(B_0\ge1\), use slope \(0\) on
\(w_d(C)\le B_0\), and slope \(1\) on the other rows.
This selection is made on the exact profiles, independent of
\(p\); the two signed counts are added.

The extra fixed-label bound
\[
                  U_d(C,L)\ll M^\eta\quad(dL\ne0)
\]
holds directly. If \(d-LC\ne0\), the actual \(C_2\) divides
it by \(d-LC=(L-h_2) C_2\); a divisor fixes \(C_2,h_2\)
and both actual gap/cofactor pairs up to bounded lifts.
If \(d=LC\ne0\), then \(C\ne0\), \(h_2=L\), and the two
endpoint sums obey a nonzero difference-of-squares condition
\(3(S_1^2-S_2^2)=4C\), again divisor-sized. This is not
a bound on the marginal in \(C\).

The light exact projected energy at slope \(0\) is
\(O(B_0 n^4)\) by its row cap. At each \(d\) there are at most
\(m_d/B_0\) heavy rows; for fixed \(C+L\) every one of them
fixes \(L\), so its projected weight is at most
\(M^\eta m_d/B_0\). Using \(\sum_d m_d^2\le T\) gives
\(O(M^\eta T/B_0)\) for the heavy exact projected energy.
For either fixed projection, modular off-diagonal costs \(O(T)\)
over the prime band, by bounded prime divisors of the actual
nonzero exact label difference. The combined inner variance
is thus \(O(M^\eta[P_0(B_0n^4+T/B_0)+T])\).

The zero projected label \(C+\lambda L=0\) has total
\(O(M^\eta n^5)\) actual full tuples for every fixed
\(\lambda\in\{0,1\}\). At a nonzero \(d\), fix the two outer
chords. For nonzero \(V_2\), \(C_2=C_1+\lambda h_1\)
passes the Laurent test in the adaptive cofactor cut, since
the boundary contains the nonzero term \(-d/h_1\).
It costs at most \(O(M^\eta n)\) first-and-second-chord
completions per exposure. When \(V_2=0\), \(V_1=d\) fixes
the first pair up to divisors and the second costs \(O(n)\).
Thus unit deletions are negligible as before. Each of the
two exact-zero **tags**, a different condition, has already
been handled at the fourth scale in (5).

Choose \(B_0=(T/n^4)^{1/2}\). Cauchy with the outer variance
then bounds the error, including both slopes, by
\[
       O\bigl(M^\eta[P_0 n^3 T^{1/4}
                         +\sqrt{P_0 n^4 T}]\bigr).
\]
It is negligible relative to \(T/\log n\) at
\(P_0=n^{1+\kappa}\) if
\[
                         \delta>(1+4\kappa)/3 .
\]
After exact-zero and public-predicate trimming this gives a
genuine dominant-prime signed extraction with just the two
values \(0,1\), and with the exact cofactor tag unmodified
on the light rows. It neither guarantees a lower for slope
\(0\) alone nor treats an arbitrarily small excess \(\delta>0\).

## 5. Remaining scope

If \(E_\Lambda\) counts pairs at the same exact \(d\) with distinct
joint labels whose exact direction
\((C-C')/(L'-L)\) belongs to \(\Lambda\), the average inner
modular variance also has the sharper diagnostic
\[
                O\!\left(M^\eta P_0n^4+T+
                             (P_0/K)E_\Lambda\right).
\]
Indeed compare exact projected values separately. Equal exact
joint labels always cost \(M^\eta P_0n^4\), unequal exact
projections cost \(O(T)\) by bounded prime labels for each
fixed slope, and every distinct pair with an *exact* projected
coincidence contributes to at most one member of \(\Lambda\).
The remaining difficulty is precisely such true integer
directions, not an ambient cofactor height.
In particular no uniform subpower bound for every small
integer-shear fibre is possible. For odd positive \(h\)
sufficiently large take
\[
 e_1=((3h-13)/2,(h-13)/2),\qquad
 e_2=((3h-11)/2,(h+5)/2).
\]
These four roots are distinct and the exact \(L=h\) varies,
but \(d=182+8k\ne0\) and \(C+26L=104\) always. The union
of the four actual affine sequences through any initial
interval of such \(h\)'s has a fibre of order \(n\).
This is a pointwise warning, not an aggregate counterexample
and not an obstruction specifically at \(\lambda=0\).
The [exact finite checks](../experiments/cofactor_shear_slope_checks.py)
verify this family, the finite-field slope identity, and
the exceptional-row formulas.

Thus actual cofactor arithmetic survives a short additive shear
in the true ordinary gap. The loss is explicit: this argument
does not single out \(\lambda=0\), and asking for a set of
slopes shorter than \(P_0^2 n^4/T\) requires further information
on actual inner directions \((C-C')/(L'-L)\) at the same exact
\(d\). No upper bound for the nonzero configurations in (6),
nor the unrestricted \(n^5\) estimate, follows.
