# Six-chord core as restricted additive energy

This note records an exact algebraic reformulation of the recovered \`#5737\` value relations. It does **not** claim that the remaining Goldbach lemma is closed, because the exact private admissibility conditions and the \(\sigma(\varepsilon)\) bookkeeping have not yet been recovered.

## 1. Correct parameterization

The recovered six cubic-chord values satisfy
\[
v_1-v_2=v_4,\qquad
v_1+v_3=v_5,\qquad
v_1-v_2+v_3=v_6.
\]

Set
\[
x=v_4,\qquad y=v_3,\qquad z=v_2.
\]
Then necessarily
\[
(v_1,v_2,v_3,v_4,v_5,v_6)
=
(x+z,\ z,\ y,\ x,\ x+y+z,\ x+y).
\]

Thus, if \(C\) denotes the allowed set of nonzero full-length cubic chord values
\[
C=C_D(A):=\{a^3-b^3:a,b\in A,\ |a-b|\ge D\},
\]
the value-level six-chord count is
\[
N_6(C)
=
\sum_{x,y,z}
1_C(x)1_C(y)1_C(z)
1_C(x+z)1_C(x+y)1_C(x+y+z).
\]

The 12-distinct endpoint condition can only decrease the number of lifts, so \(N_6(C)\) is a valid enlarged value-level object to study.

## 2. Restricted-energy upper bound

For \(x\in\mathbb Z\), define the translate overlap
\[
R_C(x):=\{t\in C:x+t\in C\},\qquad
r_C(x):=|R_C(x)|.
\]

Fix \(x\in C\). The six membership conditions force
\[
y,z\in R_C(x)
\]
and impose one additional condition
\[
x+y+z\in C.
\]
Therefore
\[
N_6(C)
=
\sum_{x\in C}
\#\{(y,z)\in R_C(x)^2:x+y+z\in C\}
\le
\sum_{x\in C}r_C(x)^2.
\]

Define
\[
E_{\rm res}(C):=\sum_{x\in C}r_C(x)^2.
\]
Then
\[
\boxed{N_6(C)\le E_{\rm res}(C)}.
\]

Since the ordinary additive energy is
\[
E_+(C)=\sum_{d\in\mathbb Z}|C\cap(C-d)|^2,
\]
we also have
\[
E_{\rm res}(C)\le E_+(C),
\]
but using the full \(E_+(C)\) may be too wasteful: the crucial feature is that the translating difference \(x\) itself must lie in the full-length cubic-difference set \(C\).

## 3. Endpoint multiplicity of one cubic chord

For nonzero \(v\), a representation
\[
v=a^3-b^3
\]
gives
\[
v=(a-b)(a^2+ab+b^2).
\]
Hence \(d=a-b\) divides \(v\). Once \(d\) is fixed,
\[
\frac vd=3b^2+3db+d^2,
\]
a quadratic equation in \(b\), so there are at most two integer choices for \(b\).

Consequently
\[
\#\{(a,b)\in[1,M]^2:a^3-b^3=v\}
\le 2\tau(|v|).
\]
Since \(|v|\le M^3\), the standard divisor bound implies, for every fixed \(\eta>0\),
\[
m_C(v)\ll_\eta M^\eta
\]
after harmlessly rescaling \(\eta\).

Thus a value-level six-tuple has only \(M^{o(1)}\) endpoint lifts. Quantitatively, any useful power saving for \(E_{\rm res}(C_D(A))\) transfers to the endpoint-level \`#5737\` configuration up to an \(M^\eta\) loss.

## 4. What is genuinely new to prove

The core question can now be phrased as a restricted-energy estimate for
\[
C_D(A)=\{a^3-b^3:a,b\in A,\ |a-b|\ge D\},
\]
where the recovered proof has \(D=M^{1-\sigma}\).

The experimentally visible phenomenon is that increasing \(D\) sharply reduces both
\[
\max_{x\in C_D(A)}r_C(x)
\]
and
\[
E_{\rm res}(C_D(A)).
\]

A useful theorem would exploit the fact that all three differences
\[
x,\quad x+y,\quad x+z
\]
are themselves full-length cubic chord values. A generic additive-energy estimate for an arbitrary set \(C\) discards exactly this extra information and risks becoming circular with the original eighth-moment problem.

## 5. Warning: 12-distinctness is not enough

The repository contains an explicit \(A=[1,24]\), \(D=5\) 12-distinct lift. Therefore the proof must use the quantitative full-length threshold \(D=M^{1-\sigma}\), additional admissibility constraints from the exact private residual, or both.

## 6. Next exact target

Recover \(\sigma(\varepsilon)\) and the exact \`#5737\` local admissibility conditions. Then test/prove a bound of the form
\[
E_{\rm res}(C_D(A);\text{admissible})
\ll M^\eta \mathcal B(A,M,D),
\]
with \(\mathcal B\) matched to the exponent required at the preceding Cauchy--Schwarz / square-sieve step.
