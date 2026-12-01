# A02 — the two-prime Fourier numerator is maximally dense

**Status: PROVED obstruction / successor correction.**

The two-prime fan code
\[
(p_0,p_1,D_{01})
\]
is near-injective on a generic rich double fan, but this does **not** make the
CRT Fourier numerator sparse.  The two genuine congruence conditions already
generate the complete numerator system.

This closes the "selected numerator comes for free from the resultant code"
interpretation of the latest BMS successor.

## 1. Two genuine congruences

Fix a generic outer pair \(U_0,U_1\) and distinct genuine first primes
\[
p_0,\qquad p_1.
\]
Write
\[
C_i=T(U_i),
\qquad
N=T(V)
\]
for a common inner pair \(V\).

The physical first-prime conditions are
\[
N\equiv C_0\pmod{p_0},
\qquad
N\equiv C_1\pmod{p_1}.
\tag{1}
\]

Put
\[
q=p_0p_1
\]
and let \(C_\ast\pmod q\) be the CRT solution
\[
C_\ast\equiv C_i\pmod{p_i}.
\tag{2}
\]

Then (1) is exactly
\[
N\equiv C_\ast\pmod q.
\tag{3}
\]

## 2. Fourier expansion uses every numerator

The exact indicator of (1) is
\[
1_{N\equiv C_0\,(p_0)}
1_{N\equiv C_1\,(p_1)}
=
\frac1q
\sum_{a_0\bmod p_0}
\sum_{a_1\bmod p_1}
e_{p_0}\!\bigl(a_0(N-C_0)\bigr)
e_{p_1}\!\bigl(a_1(N-C_1)\bigr).
\tag{4}
\]

For one local mode pair define
\[
A\equiv a_0p_1+a_1p_0\pmod q.
\tag{5}
\]
The map
\[
(a_0,a_1)\longmapsto A
\]
is a bijection
\[
\mathbf F_{p_0}\times\mathbf F_{p_1}
\longrightarrow
\mathbf Z/q\mathbf Z.
\tag{6}
\]
Indeed modulo \(p_0\),
\[
A\equiv a_0p_1,
\]
and modulo \(p_1\),
\[
A\equiv a_1p_0,
\]
so both local modes are recovered uniquely.

Using (2), the phase in (4) is exactly
\[
e_q\!\bigl(A(N-C_\ast)\bigr).
\tag{7}
\]
Therefore
\[
\boxed{
1_{N\equiv C_\ast\,(q)}
=
\frac1q
\sum_{A\bmod q}
e_q\!\bigl(A(N-C_\ast)\bigr).
}
\tag{8}
\]

There is no selected numerator subset: all \(q\) numerators occur with equal
magnitude.

If both local zero modes are deleted and only
\[
a_0\ne0,\qquad a_1\ne0
\]
are retained, then (5) gives
\[
A\not\equiv0\pmod{p_0},
\qquad
A\not\equiv0\pmod{p_1}.
\]
Conversely every unit modulo \(q\) determines unique nonzero local modes.
Hence
\[
\boxed{
(a_0,a_1)\in\mathbf F_{p_0}^{\times}\times\mathbf F_{p_1}^{\times}
\longleftrightarrow
A\in(\mathbf Z/q\mathbf Z)^\times.
}
\tag{9}
\]

So the nonzero-mode expansion uses the **complete reduced numerator system**.

## 3. The achieved resultant does not select the numerator

Let
\[
D=D_{01}(V)
\]
be the achieved resultant-difference coordinate from
\`a02-two-prime-one-resultant-fan-code.md\`.

Multiplying (4) by any function of \(D\), or restricting to one exact value
\(D=d\), does not alter the Fourier index set.  Explicitly,
\[
1_{D=d}
1_{N\equiv C_\ast\,(q)}
=
\frac1q
\sum_{A\bmod q}
1_{D=d}\,
e_q\!\bigl(A(N-C_\ast)\bigr).
\tag{10}
\]

Thus the near-injectivity
\[
V\mapsto(p_0,p_1,D)
\]
is strong **physical provenance**, but it does not by itself correlate
\(D\) with the CRT numerator \(A\).

In particular a Hilbert-space basis vector \(e_D\) can preserve the
resultant label, but the numerator set in every \(D\)-coordinate is still the
full set from (8), or the full reduced set from (9).

## 4. On the physical solution locus the congruence phase is constant

For an actual common neighbor satisfying (3),
\[
N-C_\ast=kq
\]
for some integer \(k\).  Therefore for every numerator
\[
e_q\!\bigl(A(N-C_\ast)\bigr)=1.
\tag{11}
\]

Hence the two-prime congruence phase itself supplies **no oscillation at all**
after one restricts to the physical solution locus.

This is expected: the additive characters in (4) are dual certificates of
the congruence, not an additional signed observable on its solution set.

Consequently any cancellation that closes the A01/A02 residual must come
from something not contained in the bare two-prime congruence phase:

* the original root weights;
* a genuine \(D_{01}\)-dependent phase/twist;
* the centered \(W_\square\) character;
* shared-root interference across several outer anchors;
* or an equivalent signed structure.

## 5. Consequence for the BMS successor

The previous audit
\`a02-two-prime-bms-parameter-audit.md\`
showed that scalar BMS is one full power short even under optimal modulus
energy.

The present calculation rules out the most immediate attempted repair:

> the near-injective \((q,D_{01})\) code does **not** make the Fourier
> numerator family sparse.

Therefore one should not seek a "selected-numerator large sieve" unless a
new theorem first produces an actual coupling
\[
A=A(D_{01},\text{physical root data})
\]
or inserts \(D_{01}\) into the oscillatory phase.

A merely vector-valued version with coordinate \(D_{01}\) keeps the physical
provenance but still sees all reduced numerators and hence does not remove the
BMS reciprocal-energy loss.

## 6. Updated live successor

The two-prime fan remains valuable because
\[
V\mapsto(p_0,p_1,D_{01})
\]
has subpower fibre.  But its next use must be **signed/shared-root**, not
numerator-sparsity.

The strongest remaining options are:

1. combine the exact resultant coordinate with the centered character so that
   \(D_{01}\) enters the phase itself;
2. exploit the same physical \(V\) across a rich triple fan, where three
   genuine primes and two achieved resultant differences are simultaneously
   near-injective;
3. convert any failure of signed cancellation into the already-classified
   shared-root / hyperbola / norm-bank degeneracies.

This obstruction is independent of the BMS constants and therefore survives
any quantitative improvement of the same all-numerator theorem.
