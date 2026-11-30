# One cleared virtual tag determines an actual vertex and ordinary defect

**Unconditional two-endpoint estimate, including the exceptional
pure-cube fibre, and a marked mixed cut.** Fix integers \(d\ne0,k\) of
polynomial height in \(M\), write \(f(z)=z^3+kz\), and put
\[
 \begin{aligned}
 C(h)&=(h^3+kh-d)\big((h^3-2kh-d)^2+9kh^4\big),\
 J(h)&=C(h)/(27h^3) \quad(h\ne0),\
 G_d(z)&=f(z)(d-f(z)),\
 Z(h,z)&=C(h)-27h^3G_d(z).
 \end{aligned}
\]
Here \(J_d\) is the true [virtual score product](shared-virtual-chord-moduli.md);
\(G_d(z)\) uses one actual signed endpoint. Unlike an inequality for
a supplied single horizontal chart, every prescribed exact value
of either \(J(h)-G_d(z)\) or \(Z(h,z)\) permits only
\(M^\eta\) **total** ordered integer pairs \((h,z)\) of polynomial height.

## 1. Uniform exact codes

If \(J(h)-G_d(z)=a/b\) for supplied integers \(a,b\), \(b\ne0\),
clearing the denominator and reducing modulo \(h\) gives
\(h\mid b d^3\), since \(C(0)=-d^3\). Hence only divisor-many signed
\(h\)'s are possible, and at each allowed \(h\) the prescribed
\(G_d(z)\) leaves at most six \(z\)'s. The scalar rational offset can
be zero or have either sign; no coprimality hypothesis on \(h,d\) is
used. The test excludes \(h=0\) where \(J\) is not defined.

For the exact **integer** tag \(Z(h,z)=\ell\), reduction gives
\(h\mid\ell+d^3\); this is equally good unless \(\ell=-d^3\).
For this exceptional value,
\[
 C(h)+d^3=-3d^2kh+h^3\!
   \left(h^6+6kh^4-3dh^3+9k^2h^2-3dkh+3d^2+4k^3\right).
\]
When \(k\ne0\), equality to \(27h^3G_d(z)\) forces
\(h^2\mid3d^2k\ne0\), sufficient again. When \(k=0\) the
exceptional equality instead is
\[
 27 z^3(d-z^3)=h^6-3dh^3+3d^2
 \quad\Longleftrightarrow\quad
 (2h^3-3d)^2+27(2z^3-d)^2=24d^2.
\]
This is a fixed **nonzero** binary norm equation: in
\(\mathbb Q(\sqrt{-3})\) the two algebraic integer factors
\((2h^3-3d)\pm3\sqrt{-3}(2z^3-d)\) have product \(24d^2\).
There are divisor-many possible ideal factors and finitely many
units (or apply the [uniform binary norm count](pair-sum-norm-bands.md)).
Each norm representation determines \(h^3,z^3\) and hence the
integers. This proves the same uniform bound in the last branch.
Zero score, zero vertex value, and nonzero singular cubic levels
need no additional exception; only the ordinary pole \(h=0\) is
excluded from the claim.

## 2. Two real endpoints, opposite actual axes

In a true open block \((x,y';y,x')\), set
\[
 h=x-x'+y'-y,\qquad d=f(x)-f(x')+f(y')-f(y),\qquad
 V_e=f(y')-f(x').
\]
Use the marked primes \(q\mid x-x'\), \(s\mid y'-y\) with
\(3h\) units there, so both actual marked axes really have a
virtual complementary chord. At \(q\) its true signed endpoints
are \(y',-y\); at \(s\) they are \(x,-x'\). Thus
\[
             J(h)\equiv G_d(-y)\pmod q,
       \qquad J(h)\equiv G_d(x)\pmod s .
\]
The **actual** difference of these two displayed endpoint values
has the exact further factorization
\[
             G_d(x)-G_d(-y)=(f(x)+f(y))V_e .
\]
It is nonzero on the common nonzero-sign, injective piece with
four distinct roots. Under the earlier
[absolute marked primitivity](record-absolute-mark-primitivity.md),
it is also a unit at each actual crossed prime: neither
\(f(x)=\pm f(y)\) in the residue field nor
\(f(y')=f(x')\) in that field is the one allowed marked pair.
Consequently the top-endpoint tag \(Z(h,x)\) is zero mod \(s\)
and a unit mod \(q\); the bottom-endpoint tag \(Z(h,-y)\)
is zero mod \(q\) and a unit mod \(s\). These are distinct,
real local incidences. They do not show that either exact tag
is zero, that a tag is supplied independently of its receiver,
or that taking both moduli determines the integer tag.

Likewise for arbitrary vertex scores \(u,v\), the quadratic
map \(u\mapsto u(d-u)\) has exact difference
\((u-v)(d-u-v)\). Its nonzero difference fibres on integer
scores are divisor-size, since fixed factors give both the sum
and the difference of \(u,v\). For the displayed opposite
endpoints this factorization uses the true hidden chord
score as one factor.

## 3. What can be removed at the original mixed scale

Count a true bank at the exact \(p,d\), with \(B_h\) its
horizontal profile and \(B_{h,z}\) the profile with one
specified signed displayed root \(z\). All weights are
nonnegative. If two such profiles are compared by exact
equality or a supplied exact displacement of their \(Z\)
labels (or of their rational shifted \(J\) labels), their
coordinate compatibility graph has row and column degrees
\(M^\eta\) by §1. Hence Cauchy, or
\(ab\le(a^2+b^2)/2\) at each compatible pair, bounds the
paired weight by \(M^\eta\sum_{h,z}B_{h,z}^2\) for one
profile, or the geometric mean of the two such bounds for
different profiles. Since \(\sum_{h,z}B_{h,z}^2\le\sum_hB_h^2\),
the [ordinary horizontal joint upper](global-horizontal-rational-predictors.md)
gives the existing absolute fifth-scale budget on this **new
two-coordinate label** in the \(p,d\)-only projection. The
[fully locked upper](fully-locked-horizontal-polynomial-predictors.md)
gives the separate fourth-scale budget if both crossed labels
are locked. A supplied list of \(L\) displacements multiplies
the applicable upper by \(L\). These lists may depend on the
already supplied level and locked labels, not adapt on the
unknown compared coordinates.

In particular if a single marked block is required to have
one of \(L\) preselected exact tags at each \((p,d)\), the
retained \(h\)-menu has size \(M^\eta L\) there. The square
of its total marked coefficient is bounded by
\(M^\eta L\sum_h B_h^2\). Pairing with the original
unrestricted coefficient by Cauchy gives the mixed upper
\(M^\eta(L n^5 T)^{1/2}\) (use bounded multiplicity of
\(p\mid d\ne0\)). For \(T\ge n^{5+\delta}\) and
\(P=n^a\), this is negligible against the original
\(T/(P(\log n)^{O(1)})\) when \(L\le n^{\delta-2a-\xi}\)
with fixed \(\xi>0\) and small divisor losses. None of these
bounds pays an extra independent normalization by \(QS\).
A congruence to one of the above tags is **not** an exact
tag menu. Even though real \(q,s\) contacts always provide
the two simultaneous congruences of §2, there is no general
bounded exact carry list at this scale.

[Exact checked arithmetic](../experiments/actual_vertex_score_code_checks.py)
verifies the Laurent numerator, exceptional norm identity and
both real unit-separated crossed congruences.

## 4. Reduced numerators and an actual mixed radical extraction

Write the reduced virtual product coordinate
\(w_h=(h^3+kh-d)/(3h)=m/v\) with \(v>0\) and \((m,v)=1\).
The denominator of
\[
 J(h)=\frac{m[(m-kv)^2+kh^2v^2]}{v^3}
\]
is **exactly** \(v^3\): at every prime of \(v\) its numerator is a unit.
Subtracting the integer \(G_d(z)\) leaves the same denominator.
If \(g=\gcd(|h|,|d|)\), then \(v=3|h|/(\lambda g)\) for some
\(\lambda\in\{1,3\}\); the greatest common divisor of the unreduced
numerator with \(|h|\) is \(g\), so the only additional factor in its
greatest common divisor with \(3|h|\) can be \(3\). Consequently
\[
       Z(h,z)=\operatorname{sgn}(h)(\lambda g)^3
                         \operatorname{num}\big(J(h)-G_d(z)\big),
\]
where the numerator on the right is reduced. Since \(g\mid d\),
a prescribed reduced numerator already determines both \(h,z\)
up to divisor-many choices by §1, including the exceptional value
and also the separately encoded zero. No denominator is supplied.

A lower-degree alternative is the true virtual-chord deficit
\[
                         A(h,z)=d-f(z)+f(z-h).
\]
Every prescribed value \(A(h,z)=c\) also determines divisor-many
integer \((h,z)\) with \(h\ne0\). If \(d-c\ne0\), this is just the
nonzero binary cubic difference: \(h\mid d-c\) and a genuine
quadratic remains. If \(d-c=0\), cancelling \(h\) gives
\[
 3z^2-3zh+h^2=-k,\quad	ext{or equivalently}\quad
 (2h-3z)^2+3z^2=-4k .
\]
There is no nonzero \(h\) when \(k\ge0\); otherwise this is another
fixed nonzero binary norm. This argument does not assume that
the virtual mate \(z-h\) belongs to the actual input. In the two
actual displayed roles,
\[
 A(h,x)=3(y'-y)(y'-x')(y+x'),\qquad
 A(h,-y)=3(x-x')(x'-y')(x+y') .
\]
These actual tags are nonzero on the common-sign, distinct-root
piece. In contrast to the cleared score tags, here the real
ordinary gaps themselves are factors of the tag.

These two-endpoint encodings imply a **forced fresh ordinary
radical on the original mixed count**, not just on independently
sampled rich banks. Fix a real outer four-root tuple, and hence
its exact \(d\ne0\). It may supply any nonzero polynomial-height
integer whose prime support is \(S_0\); for example take a product
of all its nonzero scores, roots or prescribed auxiliary factors.
Include primes of \(3d\) in \(S_0\) if desired. For an actual
marked inner block at this level, enlarge the forbidden support
by its **actual** \(q,s\). In either specified actual endpoint
role, let \(N\) be the nonzero reduced numerator above or its
nonzero direct deficit \(A(h,z)\). Suppose the product of the
*distinct* prime divisors of \(N\) outside this support is at
most \(n^\tau\).

For fixed outer tuple, enumerate the inner \(q,s\) in their bands
at cost \(O(QS)\), and enumerate the remaining radical at cost
\(O(n^\tau)\). For each choice, the possible signed \(N\)'s have
polynomial height and are supported on prime divisors of a
fixed polynomial-height integer. Their number is \(M^{o(1)}\)
by the [truncated Rankin bound](anchored-invariant-mark-river.md):
large exponents on those primes are allowed, but the integers
being counted have bounded height. Each exact \(N\) determines
\((h,z)\) divisor-many as above. With \(h,d,z\) fixed, the remaining
three signed roots have fixed ordinary sum and fixed sum of cubes
after subtracting the normalized linear term. The product of
their three pair sums is nonzero on the actual distinct-root,
common-sign piece, so the same binary-divisor factorization of
the three pair sums determines all three roots divisor-many.
Finally the actual \(p\mid d\ne0\) offers only divisor-many
band labels. There are at most \(n^4\) true outer tuples.

Thus the marked mixed contribution of small fresh radicals is
\[
                       \ll_\eta M^\eta n^4QS,n^\tau.
\]
It is power-small against the original
\(T/(P(\log n)^{O(1)})\) when
\(T\ge n^{5+\delta}\) and \(\tau<1+\delta-a-b-b'\) with fixed
slack for \(P=n^a,Q=n^b,S=n^{b'}\). A fixed number of these
individual bad events may be removed simultaneously, using
the same genuine lower before locking. Zero numerators have
a simpler divisor-size completion per outer tuple and can
be removed separately. This certifies an ordinary radical,
**not** a large odd-valuation part, one prime of polynomial
size, or cross-role independence. In fact the two direct
deficits have the common genuine factor \(y'-x'\); treating
their extracted radials as naturally coprime would be false.

The comparison is asymmetric in a useful way. Fix instead the
**already marked inner** block, including its \(p,q,s,d\), and
allow any prescribed prime support of polynomial height from
its actual values. There are only \(M^\eta n^4/P\) such genuine
raw marked blocks. The same nonzero-tag encoding for the freely
compared outer block costs only \(M^\eta n^{\tau'}\) at fixed
inner block: \(q,s\) and every other supplied support prime are
already known, not enumerated anew. Thus a nonzero actual
outer tag with fresh radical at most \(n^{\tau'}\) contributes
\(\ll M^\eta n^4 n^{\tau'}/P\), negligible on the original
mixed scale for \(\tau'<1+\delta\) with slack. One can therefore
have both original first-block and second-block extractions on
the **same** positive mixed count, with an outer ordinary
radical exceeding \(n^{1+\delta-\xi}\) outside the entire
support of any fixed polynomial-height menu of inner tags,
and the inner bound at its separate exponent above.
This is not odd-depth extraction and does not determine an
unknown outer modulus from the inner anchors.
