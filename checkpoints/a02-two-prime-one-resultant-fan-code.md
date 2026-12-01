# A02 checkpoint — two primes + one resultant difference are near-injective

## CLAIM — PROVED

Fix a generic outer pair \(U_0,U_1\) and a common inner pair
\(V=(y,z)\).  Put

\[
S=y+z,\qquad R=yz,\qquad D=D_{01}.
\]

The resultant difference is linear in \(R\):

\[
D=A(S)R+B(S),
\]

with \(A\) linear and \(B\) quadratic.

The cubic pair score is also linear in \(R\):

\[
T(V)=H(S)-L(S)R,
\]

with \(H\) cubic and \(L\) linear.

For assigned genuine first primes \(p_0,p_1\),

\[
T(V)\equiv T(U_i)\pmod{p_i}.
\]

After fixing exact \(D=d\), elimination of \(R\) gives two degree-\(\le4\)
congruences

\[
F_i(S;d)\equiv0\pmod{p_i}.
\]

On the generic branch \(s_0\ne s_1\) and
\(p_i\nmid a(s_0-s_1)\), each has at most four residues.  CRT modulo

\[
p_0p_1=M^{2-o(1)}
\]

leaves only \(M^{o(1)}\) physical \(S=O(M)\), then \(R\) and \((y,z)\) are
recovered with subpower multiplicity.

Therefore

\[
\boxed{
\#\{V:(p_0(V),p_1(V),D_{01}(V))=(p_0,p_1,d)\}
=
M^{o(1)}.
}
\]

The equal-sum and prime-divides-\(s_0-s_1\) exceptions are negligible on the
rich-fan scale.

Hence every generic rich double fan has maximal

\[
\boxed{n^{2-o(1)}}
\]

support in the three-coordinate code

\[
(p_0,p_1,D_{01}).
\]

## IMPACT

This lowers A01's cross-prime near-bijection from
three primes / two resultants to **two primes / one resultant**.

## FILE

- \`notes/a02-two-prime-one-resultant-fan-code.md\`

## NEXT

Test pairwise sparse-moduli / signed large-sieve estimates on this
near-injective code.  If they still lose a full prime factor, classify the
failure as a short resultant-curve menu and feed it to the existing adaptive
resultant cuts.
