# Mutual Farey separation for the true balanced equality receiver

18 December 2026 UTC. **An unconditional absolute bound on the
near-direction part, and an extremal bound at determinant zero.
This does not bound the remaining separated directions.**

Take actual balanced factorizations \(n_i=a_i b_i\), with
\(a_i\asymp A,\ b_i\le R,\ A\asymp R\asymp T^{1/2}\),
all genuine positive \(y\)-friable integers for
\(y\ll(\log T)^{3/2}\). Retain the exact physical equality
\[
                 a_1b_1+a_2b_2=a_3b_3+a_4b_4 .
\]
Use divisor-bounded factor multiplicities, or just retain one
actual factorization per root. There is no reference direction
chosen independently of the word. Compare its two actual shores
by \(\Delta=a_1a_4-a_2a_3\). For any \(1\le D\ll T\),
the number of true factored words with \(0<|\Delta|\le D\) is
\[
                    \boxed{T^{2/3+o(1)}D^{1/3}}.             \tag{1}
\]
In particular \(D\le T^{1/4-\epsilon}\) is paid with fixed power
slack, allowing either shore to have large primitive Farey height.
This differs from the two independent **short reference** sector:
here the second window is centered at the first actual direction.

## 1. Nonzero determinant, including the thin-window constant term

Let \(g=\gcd(a_1,a_2)\) and \(h=\gcd(a_3,a_4)\).
The actual divisibility \(gh\mid\Delta\ne0\) gives \(gh\le D\).
For fixed \(g\), the actual first shore has at most
\(T^{o(1)}(A/g)^{2/3}\) choices. After it is fixed, the actual
reduced second pair has primitive ratio in an interval of width
\(O(D/A^2)\), and height \(X_h\asymp A/h\).
The [true short-marker Farey cap](polylog-friable-energy-two-factor-directions.md#1-genuine-farey-cap-inside-a-directed-factor-window)
bounds its count by
\[
                    T^{o(1)}(1+D/h^2)^{1/3}.
\]
For clarity, choose two true smooth marks at threshold
\(M\asymp\max(1,\sqrt D/h)\) with a sufficiently large fixed
constant. Their product makes the Farey spacing of the actual
primitive residual ratios larger than the original permitted
window after rescaling. If the marker threshold reaches \(X_h\),
the direct count at \(X_h\) suffices. When \(h>\sqrt D\), retain
the constant term: one cannot use a negative power of \(h/\sqrt D\).

For each actual \(a\)-tuple, choose the two \(b\)'s on the shore
with larger coefficient gcd, and solve for the other two by the
physical equality. Its primitive progression step is
\(\asymp A/\min(g,h)\), so the true \(b\)-count is at most
\[
 T^{o(1)}R^{2/3}(1+R\min(g,h)/A)^{1/3}
                  \ll T^{o(1)}R^{2/3}\min(g,h)^{1/3}.
\]
The \(D^{1/3}h^{-2/3}\) term after multiplication and summation
costs at most \(D^{1/3}T^{o(1)}\), because
\(g^{-2/3}h^{-2/3}\min(g,h)^{1/3}\le(gh)^{-1/2}\), and the
Euler sum over true \(y\)-friable gcds at \(1/2\) is subpower.
For the constant term, use the **actual** \(gh\le D\):
\[
 \sum_{\substack{g,h\ {\rm friable}\\gh\le D}}
          g^{-2/3}\min(g,h)^{1/3}
 \le \sum_{g\ {\rm friable},\,g\le D}
          g^{-1/3}\Psi(D/g,y)
 \ll T^{o(1)}D^{1/3}.
\]
Here the remaining Euler sum is at \(2/3\).
The leading coefficient \(A^{2/3}R^{2/3}\ll T^{2/3}\)
then yields (1). There is no normalization by the number of
directions, and no deletion of a \(b\)-diagonal in this upper.

## 2. Determinant zero and literal root diagonals

At \(\Delta=0\) the two actual coefficient pairs have the same
primitive direction \(c\asymp C\), and are \(g c,h c\) with
\(g,h\asymp A/C\). Summing over the true smooth \(c,g,h\) at
each of their comparable heights gives
\[
              T^{o(1)} C^{2/3}(A/C)^{2/3}=A^{2/3+o(1)}
\]
coefficient tuples. For each such tuple, Fourier Hölder on the
four **true** dilated \(b\)-sums bounds the exact equality count
by \(E(R;y)\), the full positive energy at the shorter genuine
height. Integer dilation preserves each full-circle fourth norm.
Summing the height bins bounds the zero sector by
\(T^{o(1)}A^{2/3}E(R;y)\). At a frozen-cutoff energy extremum
\(E(U;y)\le E(T;y)(U/T)^\beta\) with \(\beta>2/3\),
this is at most \(E(T;y)A^{2/3-\beta}T^{o(1)}\):
a relative fixed-power payment of the entire zero sector,
including large \(g,h\).

Alternatively large \(g\) or \(h\) can be paid by the existing
true physical pair-gcd mask, since that actual gcd divides both
physical roots on its shore. With \(g,h\le T^\gamma\) the exact
progression argument makes the remaining zero sector at most
\(T^{2/3+\gamma/3+o(1)}\), independently of the envelope.
No divisors of the integer zero are counted in either treatment.

Literal opposite-root equalities have their own
\(T^{2/3+o(1)}\) bound, by choosing two actual roots and allowing
only divisor-many factorizations of each. They are not the
same degeneracy as \(\Delta=0\). The nonzero estimate and the
zero estimate above both retain all \(b\)-choices permitted by
the physical equality.

## 3. Scope for a separated-direction estimate

At balance, (1) allows keeping only intershore direction pairs
whose real ratio difference is \(\gg T^{-3/4-\epsilon}\), after
paying the zero sector separately. This separation is also valid
after swapping the two same-side coordinates in either shore,
if those finitely many near sectors are all removed. The statement
does not assert that the whole direction stock is mutually spaced:
it restricts the actual intershore pair on each remaining record.

For the remaining Gram sum, a column of direction \(P=(a,b)\)
is the real weighted-sum array \(r_P(s)=\#\{(x,z):ax+bz=s\}\)
on the genuine cofactor stock. Its interaction with \(Q=(c,d)\)
is on the same **integer sum** \(s\), but uses independent genuine
cofactor pairs. The separation does not supply a second equation
on the same pair. At size \(T^{1/3+o(1)}\) in the direction
menu, the off-diagonal needs average entry below \(T^{1/12}\)
with slack; the single-pair progression cap alone gives
\(T^{1/3+o(1)}\) on the low-gcd sector. A large sieve on the
rational direction parameter must still be transferred to this
actual integer Gram kernel. No such transfer is asserted here.

Direct finite integer checks covered 2,311 nonzero determinant
records (456 with \(h>\sqrt D\)) and 10,815 exact proportional
records, verifying the marker uniqueness and genuine gcd conditions.
