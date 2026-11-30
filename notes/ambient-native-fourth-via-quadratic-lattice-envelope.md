# Sharp ambient native fourth bounds from a quadratic lattice envelope

An arbitrary positive-weighted native chord bank on one
ambient integer interval of radius \(X\) has an exact fourth
bound \(M^\eta X^5/q^3\). It also admits independent long-gap
and center pitches, even when the center's prescribed
residue depends arbitrarily on the gap. The ambient bound
has the right power for a full interval. It is not a
pointwise comparison for arbitrary sparse weights. The exponent
of the integrated rectangle bound also follows from the earlier
[scalar divisor orthogonality](scalar-divisor-orthogonality-for-native-length-banks.md);
what is new here is the **pointwise smooth ambient envelope**
and its arithmetic-conductor application, not that exponent alone.

All integer data and coefficients are of polynomial height
in \(M\), and constants may depend on this height exponent,
fixed smooth functions, and \(\eta>0\). The notation \(M^\eta\)
always allows replacing intermediate exponents by smaller
ones. Let \(f(x)=A x^3+B x^2+C x+D\) with \(A\ne0\).
For each nonzero native chord, \(h=x-y\) is its ordinary
gap, \(S=x+y\) its center, and \(v=f(x)-f(y)\) its score.

## 1. An ambient dyadic rectangle

Let \(h=\ell t\) for a fixed positive integer pitch \(\ell\)
and positive \(t\in[L,2L)\), \(L\ge1\). At each such \(t\)
the actual center may be restricted to an arbitrary known
arithmetic progression \(S=s_t+mz\) of common positive
integer pitch \(m\), with \(|z|\ll K\) for \(K\ge1\).
There is no regularity assumption on the sequence \(s_t\).
Any input subset of these actual chords, with arbitrary
weights in \([0,1]\), satisfies
\[
 \boxed{\qquad
   \int_{\mathbb T}\left|\sum_{\text{actual chords}}
                  w_{x,y}e(\alpha v)\right|^4\,d\alpha
                               \ll_\eta M^\eta K^2 L^3 .
       \qquad}                                                \tag{1}
\]
For negative \(t\) reverse the signs of the chords, and
combine finitely many signs by the triangle inequality.

Indeed replace the phase scores by the integer scores
\[
   V=\frac{4v}{\ell}
      =t\big(A\ell^2t^2+3AS^2+4BS+4C\big).                    \tag{2}
\]
The exact four-score equality is unchanged. The pair \((t,z)\)
determines its two real endpoints uniquely, if the pair
is genuine at all. By coefficient positivity **after exact
orthogonality**, enlarge to all \(t\in[L,2L)\cap\mathbb Z\)
and \(z\in\mathbb Z\) with weights \(w(z/K)\); here \(w\) is
a fixed smooth nonnegative compactly supported function at
least one on the relevant real \(z/K\) range. Parity and actual
endpoint membership may be dropped. Write \(F\) for this
enlarged polynomial phase. It is a sum over \(t\) of unit
modulations times quadratic theta sums with phase
\[
       t \xi z^2+\gamma_t z,\qquad
       \xi=3 A m^2\alpha,\qquad
       \gamma_t=t(6Ams_t+4Bm)\alpha .
\]

First,
\[
                         \|F\|_2^2\ll M^\eta K L.            \tag{3}
\]
For every nonzero integer score \(V\), \(t\mid V\), and after
\(t\) is known (2) is a nonconstant quadratic in \(S\), so
the ordered multiplicity is divisor-size. A possible zero
score in the enlarged box also has divisor-size multiplicity:
\[
      (3AS+2B)^2+3A^2\ell^2t^2=4B^2-12AC .
\]
The right side is nonzero if an actual nonzero \(t\)
satisfies it; representations of this definite binary norm
in \(\mathbb Q(\sqrt{-3})\) cost \(M^\eta\). At nonzero
norm, each norm element generates an ideal whose integral
norm is the given integer, and there are divisor-many
such ideals and bounded units. This also shows why no
artificial zero-mode count proportional to \(KL\) is
hidden in (3).

## 2. Dirichlet approximation and exceptional lattice lines

For \(K\) above a fixed constant, Dirichlet's theorem
supplies, for each \(t\), a reduced approximation \(a_t/d_t\)
to \(t\xi\) with \(1\le d_t\le K\) and error
\(|\epsilon_t|\ll1/(d_t K)\). A harmless rounding of real
\(K\) is allowed. The smooth quadratic theta bound, uniform
in the accompanying real linear coefficient \(\gamma\), is
\[
  \left|\sum_z w(z/K)e\big((a/d+\epsilon)z^2+\gamma z\big)\right|
       \ll_w \frac{K}{\sqrt{d(1+K^2|\epsilon|)}}.             \tag{4}
\]
To see this, apply Poisson summation on the residue classes
modulo \(d\), using the complete quadratic sums of modulus
at most \(\sqrt{2d}\). The latter follows by squaring,
changing variables by the residue difference and noting that
\(d\mid2a h\) holds for at most two residues \(h\).
The Poisson integral at dual index \(j\) has phase
\(K^2\epsilon u^2+K(\gamma-j/d)u\).
For \(O_w(1)\) integers \(j\) near \(d\gamma\), use the
uniform second derivative integral bound
\(O_w((1+K^2|\epsilon|)^{-1/2})\). For the others,
\(|j-d\gamma|\) is sufficiently large that no derivative
vanishes on the smooth support, since
\(K^2|\epsilon|\ll K/d\). Repeated integration by parts
gives \(O_{w,N}((1+(K/d)|j-d\gamma|)^{-N})\), whose sum
is at most the same bound, using \(K/d\ge1\).
The linear phase, however large, only moves the center
of the \(j\)-range. For bounded \(K\), (1) instead
follows from (3) and \(\|F\|_\infty\ll K L\).

Dyadicize the actual height
\(d_t(1+K^2|\epsilon_t|)\) into \(U\le O(K)\), with
\(O(\log M)\) such bins. At such a bin, \(\epsilon_t=t\xi-a_t/d_t\)
gives integer approximants
\[
     j=t d_t,\qquad
      0<j\ll L U,\qquad |j\xi-a_t|\ll U/K^2.                \tag{5}
\]
A literal integer point \((j,a_t)\) in this box arises
from at most divisor-many \(t\), since \(t\mid j\).
Under the geometric rescaling
\[
     (j,a)\longmapsto (j/(LU),\, (j\xi-a) K^2/U)
\]
the lattice has covolume \(\Delta=K^2/(LU^2)\), and
the box in (5) has bounded radius.

The number of lattice points in this fixed box **outside
one lattice line** is \(O(1/\Delta)\), with no added
\(1/\lambda_1\) term. Precisely, take the line of a
primitive shortest vector of Euclidean length \(\lambda_1\).
If there is an off-line point in the box, then
\(\lambda_1\ll1\) and the distance between parallel
lattice translates, \(\Delta/\lambda_1\), is \(O(1)\).
There are \(O(\lambda_1/\Delta)\) off-line rows and
\(O(1/\lambda_1)\) points per row, proving the claim.
If the primitive shortest vector is vertical, its line
has \(j=0\), so contributes no points in (5).
The estimate also holds if the box has no off-line points.

By (4) and divisor multiplicity, all the off-line indices
in this bin contribute at most
\[
                  M^\eta \frac{K}{\sqrt U}\frac{LU^2}{K^2}
                    \ll M^\eta L\sqrt K
\]
to the triangle bound for \(F\). The one retained rational
line, if nonvertical and occupied, has primitive slope
\(a/r\), \(\gcd(a,r)=1,\ 1\le r\ll LK\).
For its points \(a_t/d_t=t a/r\) **exactly**, so
\(d_t=r/(r,t)\), and \(|\epsilon_t|=t|\xi-a/r|\).
For all dyadic \(t\in[L,2L)\),
\[
   \sum_t \sqrt{(r,t)}
    \le \sum_{\substack{d\mid r\\ d<2L}}
                  \sqrt d\,\#\{t\in[L,2L):d\mid t\}
    \ll L\,\tau(r).
\]
Thus the sum on that lattice line is at most \(M^\eta\)
times the genuine rational envelope
\[
          \mathcal M_{a/r}(\xi)
              =\frac{KL}{\sqrt r\,
                \sqrt{1+K^2L\|\xi-a/r\|_{\mathbb T}}}.
\]
The torus distance may replace the real distance for an
upper. Dyadic summation yields one pointwise bound for
the **enlarged** phase:
\[
 |F(\alpha)|\ll M^\eta\big(L\sqrt K+
      \max_{\substack{r\ll LK\\a\bmod r,\ (a,r)=1}}
                     \mathcal M_{a/r}(3Am^2\alpha)\big).      \tag{6}
\]
It is not asserted for the originally sparse \(z\)-weights.

On the part where \(|F|\le C M^\eta L\sqrt K\), use
(3) to bound its fourth integral by \(M^\eta K^2 L^3\).
On the complementary part choose \(C\) sufficiently large
and use the fourth of the maximum in (6).
The nonzero integer map \(\alpha\mapsto3Am^2\alpha\)
pushes Haar measure forward to Haar measure. Integrate the
maximum by summing the fourth over the rationals:
\[
   \int_{\mathbb T}\max_{a/r} \mathcal M_{a/r}(\xi)^4\,d\xi
      \ll \frac{(KL)^4}{K^2L}
                \sum_{r\ll LK}\frac{\varphi(r)}{r^2}
      \ll M^\eta K^2 L^3 .
\]
This proves (1). In particular no unweighted triangle
bound of size \(K^2L^4\) is needed in the extended
minor phase set.

## 3. Affine-compressed and pitched banks

If both endpoints live in integer coordinates in an
interval of radius \(X\) and \(q\mid h\ne0\), take
\(K\asymp X,\ \ell=q,\ m=1\). Dyadicize \(t\) and use
Minkowski; since \(L\ll X/q\), obtain
\[
       \int\left|\sum_{\text{actual }q\text{-chords}}
                    w_{x,y}e(\alpha v)\right|^4
                              \ll M^\eta X^5/q^3 .          \tag{7}
\]
If \(q\) exceeds the available ordinary diameter the bank
is empty. When a common affine change \(x=r+g u\) is used
before applying (7), the genuine native-modulus preservation
requires \(q\nmid g\). Then the transformed cubic has
integer coefficients of polynomial height and unrestricted
quadratic and linear terms, already covered above. If
\(q\mid g\), the original condition \(q\mid x-y\) may become
vacuous and (7) cannot be used with that \(q\).

Over a band \(q\asymp Q\), (7) sums to \(M^\eta X^5/Q^2\)
in a common actual interval. For genuine eight-distinct
tuples with a nonzero own \(p\)-gap, one may attach the
\(p\)-labels and their rows **after** specifying the eight
actual roots, at divisor cost. Thus common affine compression
with \(X\lesssim n\) and coprime native primes cuts the
[actual benchmark](large-q-row-bank-fourth-benchmark.md)
\(B_4=n^{6+2\delta}/(P^5Q^4)\) when \(M\asymp n^2\),
\(P=n^a,\ Q=n^{1/2+\beta}\), and \(5a+2\beta<2\delta\).
This divisor attachment is only claimed in the genuinely
nonzero \(p\)-gap portion. Alternatively simply sum
the \(O(P^3Q)\) named bank estimates, with an extra
\(P^3\) cost rather than using such attachment.

There is also an anisotropic form: impose \(q c\mid h\ne0\)
and one center class modulo \(m\) for each real \(h\).
Taking \(L\ll X/(q c)\), \(K\asymp1+X/m\) in (1) yields
\[
                    M^\eta (1+X/m)^2 (X/(qc))^3,            \tag{8}
\]
with the usual no-chord alternative at excessive pitch.
The center representatives \(s_t\) can be taken in
\([0,m)\), so \(|z|\ll1+X/m\) even when \(m>X\).
All bounds concern actual weights in \([0,1]\),
but the proof first enlarges for an integrated even norm.
For a full interval of pure cubes, \(L\asymp X/q\) with
\(q\ll X\), there are \(\asymp X L\) actual chords in
a long dyadic positive-gap bank. Their compressed scores
\(4v/q\) lie in an interval of length \(O(X^2 L)\).
Cauchy on ordered pairs of scores gives a fourth lower
\(\gg (XL)^4/(X^2 L)=X^2 L^3\). Thus the power in
(1), (7) is sharp for this full-interval use.

## 4. Pure cubes with a large zero-residue score conductor

There is an arithmetic application with **no supplied
common root compression**. For each named light
\((p,q,i,j)\)-bank choose one independent integer
\(d\ge d_*=n^{3-\omega}\), \(q\nmid d\), before integrating.
Keep only actual edges with
\[
                            x^3\equiv y^3\pmod d ,
\]
with nonzero score and actual native \(q\)-contact.
The conductor can vary by the named bank; let \(\omega\)
be a fixed small nonnegative parameter (e.g. \(\omega\le
1/10\)). Then the **sum of the marked fourth norms** obeys
\[
           \mathcal E_{4,\rm cond}
                   \ll_\eta M^\eta P^3 n^{4+(5/3)\omega-2\beta}.
                                                                  \tag{9}
\]
At \(B_4\) this is power-small if
\(8a+(5/3)\omega+2\beta<2\delta\).
In particular a common pure-cube score conductor of size
\(n^3\), *besides the native factor*, is enough at this scale.
This is not a translated residue condition.

Here is the real congruence decomposition. At each
\(\ell^e\Vert d\) define \(v_\ell(g)=
\min(v_\ell(y),\lceil e/3\rceil)\); this
defines one of divisor-many global \(g\mid d\).
Both roots are divisible by \(g\).
When \(3v_\ell(y)\ge e\), this follows simply from
\(x^3\equiv0\bmod\ell^e\).
Otherwise \(v_\ell(x)=v_\ell(y)<e/3\); on their unit parts
one has a cubic-root-of-unity slope modulo
\(\ell^{e-3v_\ell(g)}\).
For any fixed \(y\) in the original coordinates, this
gives at most three progressions locally, with effective
pitch at least \(\ell^{e-2v_\ell(g)}\):
in the saturated case the pitch is
\(\ell^{\lceil e/3\rceil}\); in the unsaturated case
multiply the unit relation back by \(\ell^{v_\ell(g)}\).
The unit group has at most three cube roots of unity at
every prime power, also at \(2\) and \(3\).
By CRT the original lanes have pitch at least \(d/g^2\),
coprime to \(q\). The extra true \(q\)-contact therefore
gives independent pitch \(q d/g^2\) in this lower-bound sense.

For each fixed \(g\), write \(x=g x_0,\ y=g y_0\) and
\(X\asymp M/g\). The normalized cube congruence has
modulus \(d'=d/\gcd(d,g^3)\ge d/g^3\).
At every prime of \(d'\), both normalized coordinates
are units. Thus \(x_0\equiv\rho y_0\bmod d'\) for one
of divisor-many cube-root slopes \(\rho\), fixed before
counting in that piece. Split \(c m\asymp d'\) into
the prime powers on which \(\rho=1\) and the nontrivial
ones. More precisely, at \(3^j\Vert d'\) replace \(3^j\)
by \(3^{\max(j-1,0)}\) if necessary and put that factor
in \(c\); a nontrivial cube-root unit at \(3\) is still
\(1\) to this depth, and only a factor \(\le3\) is lost.
Away from \(3\), a nontrivial cubic-root unit is already
nontrivial modulo its prime. Hence on the \(m\) part
\(1-\rho\) is a unit, and \(m\) is odd. It follows that
\[
    q c\mid h_0=x_0-y_0,\qquad
     S_0=x_0+y_0\equiv
            -\frac{1+\rho}{1-\rho} h_0\pmod m .
\]
Both axes in (8) are therefore genuine.

Split \(g\) at \(d_*^{1/3}\). For \(g\ge d_*^{1/3}\)
use (7) in \(X\lesssim M/d_*^{1/3}\), since \(q\nmid g\).
For \(g<d_*^{1/3}\) and \(m\le X\), (8) costs at most
\(M^\eta X^5/(q^3 d'^2)\), since \(c^3m^2\gtrsim d'^2\).
This is bounded by
\[
          M^\eta\frac{M^5 g}{q^3 d^2}
                   \le M^\eta\frac{M^5}{q^3 d_*^{5/3}},
\]
the same bound as for high \(g\).
If \(m>X\), use (8) with its constant center count.
When \(g\ge n^{1/3}\) this is
\(M^\eta X^3/q^3\ll M^\eta n^{7/2-3\beta}\).
When \(g<n^{1/3}\), the fixed-\(y\) lanes above give
at most \(M^\eta(1+M g^2/(q d))\ll M^\eta\)
actual mates. The whole bank mass in that piece is
\(\ll M^\eta n/P\) by the true light own row cap,
and its exact fourth is \(\ll M^\eta(n/P)^3\) by the
binary score divisor bound and the trivial supremum.
All pieces are divisor-many and Minkowski suffices.

Summing the resulting per-bank bound over \(O(P^3Q)\)
labels proves (9). If only one of four roles is marked,
Hölder on the labelled phase spaces gives a mixed error
at most \(\mathcal E_{4,\rm cond}^{1/4}\mathcal E_4^{3/4}\)
when the other roles have fourth bound \(\mathcal E_4\).
In particular comparison of the positive full and
conductor-deleted fourth integrands gives the same
absolute \(L^1\) bound up to an absolute constant.
Thus this error remains small on any measurable adaptive
phase/prime mask in an \(\mathcal E_4\ge B_4\) record.
No arbitrary phase-dependent choice of the conductor, no
inference of zero-residue concentration from a phase
maximum, and no full generic fourth bound are asserted.

[Exact finite regression](../experiments/ambient_native_fourth_lattice_checks.py)
checks the normalized polynomial identity, genuine
\(c,m\) control from composite cube conductors, exceptional
prime-power lanes including \(3\), and exact positivity
of the folded fourth majorant in a miniature true bank.
