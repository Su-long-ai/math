# Definite same-sign completion for three genuine native chords

The homogeneous binary-centre exception can be avoided *before*
counting any true scalar-zero six-root tuple: expose the root pair
of the remaining sign orientation. This is a useful short-native
length or exceptionally large prime cut, not a bound on arbitrary
common depth two in the critical \(Q\asymp n^{1/2+\beta}\) band.

Write the three nonzero signed ordinary gaps of the true native
contacts as \(h_i=x_i-y_i\), their true centres \(S_i=x_i+y_i\),
and their scores \(v_i=f(x_i)-f(y_i)\), where \(f(X)=X^3+kX\),
\[
       v_1+v_2+v_3=0,qquad
       4v_i=h_i^3+4kh_i+3h_iS_i^2 .
\]
As usual all roots lie on a common nonzero-sign piece, with actual
integer height \(O(M)\); omit fixed rescale primes when depressing
a fixed general cubic. The coefficient \(k\) can have polynomial
height. Any original other own prime \(p\) is recoverable at
divisor cost from a known true nonzero gap after all roots are
specified. No sum over an artificial native row label is used.

There are always two \(h_j,h_k\) with the same sign. Expose the
remaining whole actual contact \(i\), then specify those two
lengths. The actual equation for their unknown pair centres is
\[
 3h_j S_j^2+3h_k S_k^2
      =-4v_i-(h_j^3+4kh_j)-(h_k^3+4kh_k).
\]
The left side is definite and nonzero in any actual solution,
since \(S_j,S_k\ne0\) on this root piece. Thus no homogeneous
exception is possible for this orientation. The binary norm bound,
uniform at the stated polynomial heights, gives divisor-many
choices of \((S_j,S_k)\), fixing all actual roots. For a direct
norm interpretation, after the common sign is removed and the
equation divided by \(3\), multiply \(A S_j^2+B S_k^2=N\ne0\) by
\(A>0\), obtaining \((A S_j)^2+AB S_k^2=AN\); this is a definite
quadratic norm, with the square part of \(AB\) absorbed in \(S_k\).
Each actual norm element generates an ideal of norm \(|AN|\) in the
maximal quadratic order, hence divisor-many solutions up to the
bounded imaginary-quadratic units. This is independent of a
changing squarefree factor or height of the norm coefficients.

More precisely, for each native label \(q\asymp Q\) and slot \(r\),
let \(\mathscr H_{q,r}\) be any supplied list of permissible true
nonzero integer lengths, and \\(W_{q,r}\) its actual ordered edge
bank size. The count is at most
\[
 O_\eta\!\left(M^\eta
   \sum_{i=1}^3\sum_q W_{q,i}
          \prod_{r\ne i}|\mathscr H_{q,r}|\right).
\tag{1}
\]
Summing over the three choices of exposed slot allows each
tuple's choice to depend on its signs. It does not assume
their centres' norm is nonzero for an arbitrary fixed exposed
slot.

For common depth \(e\ge1\), \(q^e\mid h_r\) genuinely in every
slot. A signed nonzero gap has at most divisor-many native
labels; hence \(\sum_q W_{q,i}\ll M^\eta n^2\).
Writing \(L=1+M/Q^e\), the physical length range bounds each
\(|\mathscr H_{q,r}|\)\) by \(O(L)\) and \(W_{q,r}\) by \(O(nL)\).
Thus
\[
             \boxed{\quad
     \mathcal H_e\ll_\eta M^\eta
           \min(n^2 L^2,\ n Q L^3).\quad}                 \tag{2}
\]
This is also true for actual positive weights at most one. An
input-independent length interval or any supplied exact
per-slot short menu can replace the relevant factors in (1);
a generic short length menu is not inferred.

At \(M\asymp n^2\), \(Q=n^b\) and target
\(n^{4+\delta}/(P Q^2)\), if \(Q^2\lesssim M\) then
common depth two in a hypothetical larger prime band is paid
as soon as \(2(1-b)+a<\delta\), \(P=n^a\), with margin, by the
first term of (2). This does **not** justify changing the
original collision extraction to such a prime band.
At the actual \(b=1/2+\beta\) with small positive (eta),
common depth three costs \(M^\eta n^7/Q^8\) whenever
\(M/Q^3\gg1\), by the second term. This reproduces the
nonhomogeneous term of the
[prior cubic-depth bound](large-q-hexagon-prime-power-depth.md)
without paying its separate homogeneous term or summing all
own row labels. At the critical depth-two band (2) still loses
a power; no main estimate follows.

[Exact regression](../experiments/same_sign_native_definite_completion_checks.py)
gives a real six-distinct \(f(X)=X^3+119X\) scalar equality,
with all three ordinary gaps of exact depth two at \(q=5\).
One fixed exposed slot's remaining centre norm is exactly
homogeneous; the actual same-sign choice has a nonzero
definite norm. No large-band lightness is inferred from
this finite example.
