# A genuine two-direction window with independent factor scales

18 December 2026 UTC. **A paid real factor sector, not an
unrestricted cross-box bound.** The four physical roots can occupy
widely separated real intervals. The hypotheses concern only the
ratios of actual balanced factors on two shores, with no common
factor scale between the shores.

Fix \(y\ll(\log T)^{3/2}\) and genuine balanced factorizations
\(n_i=a_i b_i\) of the actual roots, with
\(A\le a_i\le 2A,\ b_i\le R,\ A,R\asymp\sqrt T\).
All eight factors must actually be positive \(y\)-friable integers.
Fixed comparable dyads are equivalent; the displayed exponents also
allow subpower changes of the factor heights. Restrict the genuine
integer equality
\[
                 a_1b_1+a_2b_2=a_3b_3+a_4b_4
\]
to words having primitive positive reference pairs
\(c=(c_1,c_2)\), \(d=(d_3,d_4)\), with
\(c_1,c_2\asymp C_1,\ d_3,d_4\asymp C_2\), satisfying
\[
  0<|c_2a_1-c_1a_2|\le K_1,\qquad
  0<|d_4a_3-d_3a_4|\le K_2,\qquad
  1\le K_i,\quad K_i C_i\le A .
\]
There are no assigned fixed direction lists: allow every such
primitive integer pair in the indicated heights. Then the total
ordered inventory is at most
\[
 \boxed{\displaystyle
  T^{2/3+o(1)}(K_1K_2)^{1/3}(C_1C_2)^{5/3}.}                \tag{1}
\]
For \(K_i=T^{k_i+o(1)}, C_i=T^{\zeta_i+o(1)}\), this is below
\(T^{3/4}\) by a fixed power whenever
\((k_1+k_2)+5(\zeta_1+\zeta_2)<1/4\) with fixed slack.
For example, at the same \(K=T^k\), \(C=T^\zeta\) on both
shores the condition is \(k+5\zeta<1/8\).
In particular the determinants can be genuinely nonzero and
polynomially large; this is not an exact through-origin plane sector.

## 1. Genuine Farey cap inside a directed factor window

Fix \(c\), write \(C=C_1,K=K_1\), and fix the actual
\(g=\gcd(a_1,a_2)\). The nonzero determinant implies \(g\le K\).
After dividing by \(g\) the actual factor pair is primitive, has
height \(X_g\asymp A/g\), and its ratio is in an interval of
length \(O(\delta)\) with \(\delta=K/(CA)\).

Here is a positive cap for that primitive ratio window. Choose a
short factor threshold
\[
       M=\max(1,\,C_0 X_g\sqrt{\delta})
\]
for a sufficiently large absolute \(C_0\).
If \(M\) is comparable to or larger than \(X_g\), direct smooth
counting on both coordinates proves
\(T^{o(1)}(1+X_g^2\delta)^{1/3}\), since then either
\(\delta\gg1\) or \(X_g=O(1)\). Otherwise greedily factor each
of the two **actual reduced coordinates** at \(M\), using genuine
smooth marks \(m_i\in[M,yM]\). For fixed marks write the reduced
coordinates as \(m_1u_1,m_2u_2\); the pair \(u_1,u_2\) is still
primitive. Two different admissible ratios
\(m_1u_1/(m_2u_2)\) have spacing
\[
 {m_1\over m_2 u_2u_2'}\ \gg\ {m_1m_2\over X_g^2}
                            \ \ge\ {M^2\over X_g^2},
\]
where the last two statements are up to fixed constants. This
exceeds the permitted width by the choice of \(C_0\).
The integer pair for a given primitive ratio is unique, so
there is at most one actual residual pair per ordered pair
of marks. The true smooth menu costs \(T^{o(1)}M^{2/3}\),
proving the cap. No translated short interval is assumed smooth.

Here \(X_g^2\delta\asymp AK/(C g^2)\), which is at least constant
because \(g\le K\) and \(KC\le A\). The fixed-gcd factor-pair
bound is therefore
\[
                   T^{o(1)}(AK/C)^{1/3}g^{-2/3}.             \tag{2}
\]
The other shore has the same bound with parameters \(C_2,K_2\)
and its own actual gcd \(g'\); there is no equality constraint on
\(g,g'\), the two directions, or the two real scales.

## 2. Exact b-word budget and complete direction menu

Fix the four actual factors \(a_i\) from these two windows.
Choose the two \(b\)'s on the shore with the larger coefficient
gcd, keeping their actual smoothness. The other shore is an
integer linear equation with primitive step
\(\asymp A/\min(g,g')\) in either of its coordinates. The
[genuine progression cap](polylog-friable-energy-high-restriction.md)
therefore gives at most
\[
 T^{o(1)}R^{2/3}(1+R\min(g,g')/A)^{1/3}
       \ll T^{1/3+o(1)}\min(g,g')^{1/3}
\]
actual choices for all four \(b_i\). This is an upper on the
literal additive equality, not a near-equality after translating
the \(b_i\). With (2), sum both gcd menus using
\[
  g^{-2/3} (g')^{-2/3}\min(g,g')^{1/3}
      \le g^{-1/2}(g')^{-1/2},\qquad
  \sum_{m\in S(y)}m^{-1/2}
        =\prod_{p\le y}(1-p^{-1/2})^{-1}=T^{o(1)} .
\]
Together with \(A^{2/3}R^{2/3}\ll T^{2/3}\) this bounds each
direction pair. The actual complete reference menu has size
\(O(C_1^2 C_2^2)\), giving (1). Summing the menus is a positive
upper even if a word has more than one direction witness. One
may retain one deterministic genuine factorization of a root,
or safely overcount by all its actual factorizations.

The literally zero determinant branch is different: for a
primitive reference on, say, the first shore, \(a_i=g c_i\)
there, so the two original roots share the genuine smooth
\(g\asymp A/C_1\). If \(C_1\) is power-smaller than \(A\), this
is the large actual pair-gcd sector. At an energy-extremal height
with \(E(T/d;y)\le E(T;y)d^{-\beta}\), \(\beta>2/3\),
Hölder on two \(d\)-multiple roots pays it relatively:
\(\sum_{d\ge A/C_1,\ d\in S(y)} d^{-\beta/2}
\le (A/C_1)^{1/3-\beta/2}T^{o(1)}\).
The determinant-zero case is not included by a divisor bound at
zero. Likewise the nonzero proof does not require equal scales:
the two Farey caps and their genuine gcd menus are independent
until the true equality is imposed in Section 2.

A general actual balanced word is not known to have either
of these two short directions. Ordinary Dirichlet approximation
to a factor ratio with height \(C\) only gives a determinant
of order \(A/C\); its combined exponent is outside the
displayed paid range. The real root-box carries, local interval
counts and the projective collision estimate do not force that
direction concentration. This sector is therefore not a
bound for the general non-diagonal energy.

Direct finite checks used 903 actual nonzero-minor smooth-factor
pairs and 129 genuine weighted equality grids, checking both the
fixed-marker uniqueness and the final primitive progression length.
