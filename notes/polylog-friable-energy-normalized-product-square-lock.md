# A square lock for the true normalized product difference

18 December 2026 UTC. **Unconditional bounds on a specified primitive
sector. The original \(T^{3/4-\delta}\) additive-energy target remains
open.**

Let \(a,b,c,d\) be positive \(y\)-smooth integers at most \(T\), with
\(y\le C(\log T)^{3/2}\). Assume
\[
 a+b=c+d=s,\qquad (a,b,c,d)=1,\qquad
 \Delta=ab-cd=(a-c)(b-c)\ne0,\qquad \kappa=\Delta/s^2 .
\]
All gaps and products below are literal. We use the usual
smooth-stock bound \(T^{1/3+o(1)}\), the uniform genuine smooth-AP
bound \(T^{o(1)}(1+J)^{1/3}\) for a progression with \(J\) terms
in this height range, and the ordinary divisor bound at polynomial
heights. The AP bound is the one used in the [primitive lattice
bound](polylog-friable-energy-balanced-plane-height.md).

## 1. Large true square locks on a single word

For every \(Q\ge1\) the number of the above words admitting any
integer \(D\ge Q\) with \(D\mid s,\ D^2\mid\Delta\) is
\[
                  \ll T^{\,2/3+o(1)}(1+T/Q^2)^{1/3}.       \tag{1}
\]
There is no smoothness assumption on \(D\).

Fix actual \(a,b\) and recover \(D\) among the divisor-many choices
dividing the positive integer \(s=a+b\). If \(p\mid D\) and \(p\)
divides one root, it divides that whole shore since \(p\mid s\).
Since \(p\mid\Delta\), it divides the other shore's product and
hence both roots of that shore as well, contradicting primitivity.
Thus all four roots are units at \(p\). For odd \(p^e\Vert D\),
\(h=a-c\) and \(k=b-c\) cannot both be divisible by \(p\), since
\(h+k=s-2c\) is a unit. Consequently the full \(p^{2e}\) divides
one of the two actual gaps: \(c\equiv a\) or \(b\bmod p^{2e}\).

At \(2^e\Vert D\) all four roots are odd. If \(e\ge2\), then
\(h+k=s-2c\) has valuation exactly one, so one even gap has
valuation exactly one and the other has valuation at least
\(2e-1\). If \(e=1\), both gaps are already even, which suffices
for the weaker modulus \(2^{2e-1}=2\). Thus by CRT there are at
most \(2^{\omega(D)}\) classes for \(c\) modulo \(D^2\) for odd
\(D\), or \(D^2/2\) for even \(D\). This resolves the prime-power
case, not just the squarefree case. The true AP bound on \(c\),
and the fact that \(d=s-c\) is forced, give (1) after the
two true first-root choices. In particular \(Q\ge T^{3/8+\epsilon}\)
pays this sector strictly below \(T^{3/4}\) for every fixed
\(\epsilon>0\).

## 2. A uniform fixed-\(\kappa\) inverse from one true root

Write \(\kappa=A/B\) in lowest terms with \(B>0\) and put
\[
                   b_0=\prod_{p^e\Vert B}p^{\lceil e/2\rceil}.
\]
Then \(s=b_0 m\) for a positive integer \(m\), and \(m^2\mid\Delta\)
since \(\Delta/m^2=\kappa b_0^2\) is an integer. Thus (1) pays
large \(m\). At fixed \(\kappa\), there are at most
\(T^{o(1)}(1+T/b_0)\) proper words by first choosing \(s\):
\(s,\kappa\) fix \(\Delta\), its two signed gap factors have
divisor-many choices, and \(2c=s-h-k\).

There is a second uniform bound at **any** \(b_0\).
Split \(m=m_1m_2\) by assigning each of its full prime powers
to the gap which receives its square, except that the full power
of \(2\) may be assigned to a gap which receives all but one
power of \(2\) in that square. The preceding local argument
applies with \(D=m\). Use signed nonzero integers \(A_1,B_1\)
defined by
\[
     h=A_1m_1^2/2,\qquad k=B_1m_2^2/2,\qquad
     A_1B_1=4\kappa b_0^2 .
\]
If assignment at \(2\) is ambiguous take either. The coefficient
product is a fixed nonzero integer of polynomial height, so
there are divisor-many possible ordered signed coefficient pairs.
There is **no independent menu of factor assignments** to sum.

Fix the true smooth root \(a\), at cost \(T^{1/3+o(1)}\). The
identities \(s=b_0m_1m_2\) and \(2a=s+h-k\) give
\[
 (A_1m_1+b_0m_2)^2
           -(b_0^2+A_1B_1)m_2^2=4A_1a.                   \tag{2}
\]
The norm is nonzero, and \(b_0^2+A_1B_1=b_0^2(1+4\kappa)>0\):
indeed \(ab>0\), \(cd\le s^2/4\). All heights are polynomial
in \(T\), including those of the norm and of both real
embeddings.

For a square coefficient (2) is an integer factorization
of its nonzero right-hand side. Otherwise write that coefficient
as \(f^2 d_0\) with \(d_0>1\) squarefree. In the quadratic
field \(\mathbb Q(\sqrt{d_0})\), the corresponding algebraic
integer has principal ideal norm \(|4A_1a|\). There are at most
\(\tau(|4A_1a|)^2\) integral ideals of that norm, uniformly in
the field, since there are at most two prime ideals over each
rational prime. For each principal ideal, generators differ
by units. Both embedding magnitudes are polynomially bounded
above and below (the lower bound uses the nonzero integer
norm). Any real quadratic unit of modulus greater than one
has modulus at least \((1+\sqrt5)/2\), by its integral trace
and norm \(1\) or \(-1\). Thus only \(O(\log T)\) generators,
up to sign, can lie in the allowed embedding range relative
to any one admissible generator. This gives \(T^{o(1)}\)
integer solutions of (2), uniformly even in the varying
coefficient. Each pair \((m_1,m_2)\) recovers \(s,h,k\) and then
all four physical roots. We obtain
\[
 \#\{\text{proper primitive words with a given }\kappa\}
      \ll T^{o(1)}\min\{T^{1/3},\,1+T/b_0\}.             \tag{3}
\]

An arbitrary menu of fewer than \(T^{5/12-\epsilon}\) actual
values of \(\kappa\) is therefore paid below \(T^{3/4}\).
Neither (1) nor (3) asserts such a menu, or a large \(m\),
for a general equal-sum inventory. The conclusion is about the
real normalized product difference, not a residue-only substitute.
