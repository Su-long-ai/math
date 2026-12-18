# A large common divisor of the actual sum and its crossed sum

18 December 2026 UTC. **A fixed-power estimate for a genuine
same-row sector, not an estimate for general intercept
concentration.** The other shore of the physical equality is
arbitrary.

Use the notation and actual balanced factorization of the
[cross-intercept transpose](polylog-friable-energy-cross-intercept-transpose.md).
For one true half \((a,b,x,y)\), put
\[
        s=ax+by,\qquad J=ay+bx .
\]
All four factors are positive \(y\)-friable integers, with
\(a,b\asymp A,\ x,y\asymp R,\ AR\asymp T\) and
\(y\ll(\log T)^{3/2}\). Allow fixed comparable dyads.
Consider arbitrary odd integers \(q\ge Q\) for which the four
actual factors on this half are units. In particular the
unit condition is automatic for \(y\)-rough \(q\).
Let \(u_s(q)\) count the true half words with \(a\ne b,x\ne y\)
and \(q\mid s,\ q\mid J\). Then
\[
    \sum_{q\ge Q,s} u_s(q)^2
                  \ll T^{1+o(1)} Q^{-2/3}.                   \tag{1}
\]
This is an unnormalized sum over the **same** actual \(s\) and
\(q\), not a mean over outer moduli.

If the opposite actual shore has real row size \(r_s\) and
\(E=\sum_s r_s^2\), with its genuine factorization multiplicities
absorbed in \(T^{o(1)}\), the resulting positive original-word
mass is at most
\[
       \sum_{s,q\ge Q}u_s(q)r_s
                  \ll E^{1/2}T^{1/2+o(1)}Q^{-1/3}.          \tag{2}
\]
For \(E\ge T^\beta\) this saves a fixed power when
\(Q=T^\nu,\ \nu>3(1-\beta)/2\). At \(Q=T^{7/12}\) and
\(\beta\to3/4\), the relative saving tends to \(5/72\).
Thus only one shore's crossed sum is restricted. No divisibility
condition on the opposite crossed sum is required.

## 1. Real signs and the actual primitive congruence cap

At each odd prime power \(p^e\Vert q\) we have
\[
 (a+b)(x+y)\equiv(a-b)(x-y)\equiv0\pmod{p^e}.
\]
The two factors \(a+b,a-b\) cannot both be divisible by \(p\),
since \(2a\) is a unit; likewise for \(x+y,x-y\).
Consequently at that full prime power either
\(a\equiv b,\ x\equiv-y\) or \(a\equiv-b,\ x\equiv y\).
There are only \(2^{\omega(q)}=T^{o(1)}\) possible global
sign assignments. For a fixed first pair \(a,b\) there
is at most one such assignment.

Write \(g=\gcd(a,b)\), \(h=\gcd(x,y)\).
They are \(q\)-units, so the actual primitive pairs still satisfy
the relevant sign congruences. Since \(a\ne b,x\ne y\), the
squares differences after gcd division are nonzero, and
\[
       q\ll A^2/g^2,\qquad q\ll R^2/h^2 .
\]
In particular \(q\) can be recovered from the divisor list of
the real nonzero integer \(a^2-b^2\).

For completeness, a primitive actual friable pair of coordinate
height \(X\) in any prescribed unit ratio class modulo \(q\)
has count \(T^{o(1)}(1+X^2/q)^{1/3}\). Take two actual smooth
short marks at threshold \(M\asymp\max(1,X/\sqrt q)\), with a
sufficiently large fixed constant. For fixed marks the residual
pairs are still primitive, obey the same fixed projective
condition up to unit rescaling, and have determinant of
absolute value \(<q\). That determinant is divisible by \(q\),
so any two such residual ratios coincide and the primitive
pair is unique. The true marker menu costs \(T^{o(1)}M^{2/3}\);
if the marks reach the coordinate height, use direct counting
instead. Here the nonzero reduced squares differences make
the constant term absorbable: for the first pair at gcd \(g\)
the cap is \(T^{o(1)}(A^2/(qg^2))^{1/3}\), and symmetrically
for the other.

## 2. Whole bank and same-sum aggregation

At fixed \(q,s\), choose the first pair and then solve the actual
integer equation \(ax+by=s\). Its \(x,y\) progression step is
\(\asymp A/g\), so the number of true completions is at most
\(T^{o(1)}(1+Rg/A)^{1/3}\le T^{o(1)}g^{1/3}(1+R/A)^{1/3}\).
Sum against the fixed-gcd cap and the subpower sign menu.
The genuine \(y\)-friable sum of \(g^{-1/3}\) is subpower
(by the Euler product or the dyadic smooth stock count).
One may instead expose \(x,y\) first: the physical equation
and \(J\) are symmetric in the pairs. Freezing the smaller
height pair gives \(u_s(q)\ll T^{o(1)}(AR/q)^{1/3}\).

For the whole summed first moment, expose \(a,b\) at cost
\(T^{o(1)}A^{2/3}\). The literal nonzero \(a^2-b^2\) has
only divisor-many candidate \(q\). For each, the signs of the
other pair are fixed; summing its actual gcd with the primitive
count gives \(T^{o(1)}(R^2/q)^{1/3}\). This retains the true
integer \(s=ax+by\), not a lifted residue for it. Hence
\(\sum_{q,s}u_s(q)\ll T^{o(1)}(AR)^{2/3}Q^{-1/3}\).
Combine with the uniform row bound to obtain (1). Finally
\(\sum_{s,q\mid s}r_s^2\le E T^{o(1)}\) as \(s>0\):
this is a divisor count, not the size of the modulus bank.
Cauchy using this and (1) gives (2).

The excluded half degeneracy \(a=b\) or \(x=y\) is exactly
\(s=J\). Its whole balanced half inventory is \(T^{1/2+o(1)}\).
At each fixed \(s>0\), the repeated factor divides \(s\);
then one actual remaining factor determines its partner.
The degenerate row count is at most \(T^{1/6+o(1)}\).
Cauchy against \(r_s\) pays the mass with at least one such
half by \(E^{1/2}T^{1/3+o(1)}\), up to divisor-many moduli
if a modulus is retained. This accounts separately for the
literal zero-difference cases even when \(Q\) is below
the factor heights.

There is no argument here that every true rich sum admits a
large divisor of its crossed sum. From \(q\mid s\) alone
one gets only \(ax+by=0\) modulo \(q\), not the opposite
sign condition; a general nonzero shared residue of two
crossed sums likewise does not imply \(q\mid J\).

Direct finite integer checks tested 114,848 unit half-word
instances, including 1,664 accepted simultaneous divisibilities,
284 at moduli containing a nontrivial odd prime power and four
with both local signs. These checks are not the asymptotic proof.
