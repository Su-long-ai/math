# Literal short-C4 phase transposition and the sign of a fixed-score site leg

**Proved.** A raw \(2\times2\) transposition gives an exact reciprocal
formula for the original literal B09 phase. It applies to the two genuine
short-C4 rosters without re-marking the prime. After realignment the same
native marked prime supplies two actual site-score equalities even when
it does not divide the new exact increment. On each fixed-score site
axis the literal nonprincipal-character kernel has unweighted
\(S_4\) (hence operator) norm \(O(p^{3/4})\); with arbitrary static masks
and marginal weights its averaged \(S_4^4\) has a full \(p^{-1}\) gain
on diffuse root-scale axes. The full mixed C4 kernel and scalar theorem
remain OPEN.

## 1. Same literal phase, four roots only

Use the notation of the
[all-prime direct kernel](https://github.com/Su-long-ai/math/blob/4b2d4a7b012c1b126b2217c822dd206d030f794a/notes/b09-all-prime-irreducible-residue-curve.md):
\(f(z)=z^3+\kappa z\), \(Q(z,w)=z^2+zw+w^2+\kappa\),
\(d(x,y)=f(x)-f(y)\), and
\[
 \phi((x,y),(z,w))=\frac{A(f(z)-f(x))}{B},
\quad
 A=(x-y)Q(z,w)-(z-w)Q(x,y),\quad
 B=(z-x)Q(w,y)-(w-y)Q(z,x).
\]
The following are exact with all displayed factors live, over the
original field or in characteristic zero:
\[
\begin{aligned}
 \phi((z,w),(x,y))&=-\phi((x,y),(z,w)),\\
 \phi((y,x),(w,z))&=\phi((x,y),(z,w))
                         \frac{f(w)-f(y)}{f(z)-f(x)},\\
 \phi((x,y),(z,w))\,\phi((x,z),(y,w))
                    &=(f(z)-f(x))(f(y)-f(x)).
\end{aligned}                                                       \tag{1}
\]
For the first equality both head differences and both determinants
change sign under swapping the two chords. For the second the two
determinants change sign while the compared heads change. The last
equality transposes \(\begin{pmatrix}x&y\\z&w\end{pmatrix}\), sending
\(A,B\) to \(-B,-A\), with new head difference \(f(y)-f(x)\).
Thus the normalized quotient \(A/B\) is invariant under either
simultaneous reversal and takes its reciprocal under raw transposition.
These are not arbitrary permutations of one chord.

For a vertical true native transition \(d(x,y)=d(z,w)=G\bmod p\),
set \(j=x-y,\ k=z-w,\ g=z-x,\ h=w-y\).
The two actual site scores then agree:
\(S=f(z)-f(x)=f(w)-f(y)\).
Hence \(A=G(j^2-k^2)/(jk)\), \(B=S(g^2-h^2)/(gh)\).
Since \(g-h=-(j-k)\), on the live native chart one may cancel this
same factor and get
\[
 \phi((x,y),(z,w))=-\frac{G(j+k)gh}{(g+h)jk}.                        \tag{2}
\]
This is a residue identity when only the increment is zero mod \(p\).
It does not assign the live rational value to a formerly zero/pole
cell. Nor does it apply to two arbitrary horizontal chords with
different native scores.

## 2. Exact short-C4 role transposition on the original marked prime

Let \(A_i,B_i\) be the actual roots at position \(i\) in the original
matching \(A=01|23\) and target matching \(B=02|13\), respectively.
They are eight of the original twelve physical C4 roots. The same
argument applies to \(03|12\) by renumbering the two right positions,
not by choosing a new witness or second book. Write \(Z_i=(A_i,B_i)\)
and \(g_i=f(B_i)-f(A_i)\); use physical offset conventions so
\[
 g_2-g_0=g_3-g_1=t_A,\qquad g_0-g_1=g_2-g_3=t_B                  \tag{3}
\]
as **exact integers** after restoring the fixed cubic output scale.
For example if the block offset is position score minus its roster
score, \(g_i\) is the \(A\)-offset minus the \(B\)-offset.
The old \(t_A\ne0\) with \(p\mid t_A\) is the original prime mark.

Let \(E,F\) be the original complete transitions on \((Z_0,Z_2)\)
and \((Z_1,Z_3)\); each is ordered \(A\)-chord, \(B\)-chord. Let
\(E',F'\) be the realigned true transitions on \((Z_0,Z_1)\) and
\((Z_2,Z_3)\), still ordered \(A\)-chord, \(B\)-chord. In the \(d\)
sign convention \(d(B)-d(A)=-t_A\) for \(E,F\), but \(+t_B\) for
\(E',F'\). Let \(v(J)\) denote the old \(\phi\) applied to the two
chords of \(J\), and \(s(J)\) be the product of their two oriented
scores. The two opposite pairs use the same literal \(H\) definition
(they have different exact increments). The first horizontal \(\phi\)
of \(H(E,F)\) multiplied by the first horizontal \(\phi\) of
\(H(E',F')\) is
\([f(A_1)-f(A_0)][f(A_2)-f(A_0)]\) by (1); likewise on the \(B\)
roster. Thus exactly
\[
 H(E,F)H(E',F')=
  \frac{v(E)v(F)v(E')v(F')}{s(E)s(E')}.                            \tag{4}
\]
The denominator \(s(E')\) is \(h(h-t_B)\), where \(h=f(A_1)-f(A_0)\)
is the actual matching secant. The denominator \(s(E)\) is an old
row-only unit and is a square in the field \(p\mid t_A\), since the
two chord scores are then the same. Each factor on the right of (4)
is a row or column unit on one of the two genuine flattened arrays.
Thus the same character \(\chi\) becomes its conjugate on the
realigned holonomy, with those four explicit unit gauges. There is
no independent character, prime, or newly sampled state in (4).
In particular realigning the four-site tensor preserves its entries
and its Euclidean/HS norm when all entries are kept, but in general
does not preserve its matrix \(S_4\) or operator norm.

The physically useful unchanged modulus is
\[
 g_2\equiv g_0=S,\qquad g_3\equiv g_1=R,\qquad R=S-t_B\pmod p.    \tag{5}
\]
The old globally injective dictionary and root privacy imply \(S,R\)
are nonzero. This holds even when \(t_B\) is a unit mod the **same**
\(p\). At fixed exact \(t_B\) and fixed \(S\), the realigned receiver
therefore lies on the product of two genuine fixed-score curves
\(C_{-S}\times C_{-R}\), where \(C_D=\{d(u,v)=D\}\) and the sites
are ordered \(A_i,B_i\). The actual mate condition is still exact:
at fixed \(t_B\) and \(S\), one specified site has \(O(n)\) choices
by the field root dictionary (fix one root, solve one cubic), and the
other is on an exact score with \(L=M^{o(1)}\) true lifts. Conversely,
for fixed **old** exact \(t_A\), one complete \(E'\) already predicts
both exact \(F'\) site scores by (3), so the re-flattened incidence
has degree at most \(L^2\) before forgetting \(t_A\).
These are different frozen variables and neither creates a new source.

All realignment charts can be made live on essentially the same high
marked positive C4 family. Original live horizontal (respectively
vertical) phases give their raw transposes live by (1), since all
necessary four-root head differences are units. Only the two new
vertical phases \(v(E'),v(F')\) may fail. Fix the old complete \(E\),
hence the site heads \(x,X\) for \(v(E')=\phi((x,y),(X,Y))\).
The head difference is a unit, while the two bad determinant conditions
in \((y,Y)\) are proper plane curves: their leading forms are
\(yY(y-Y)\) and \((X-x)(Y^2+Yy+y^2)\), respectively. By dictionary
slicing there are \(O(n)\) possible offending physical sites \((y,Y)\).
Their exact score \(g_1\) fixes the other unknown site \(g_3\) by \(t_A\),
leaving \(L\) true lifts. The other new vertical phase is identical
in the tail variables. Thus the bad opposite-pair count is \(O(LnN)\)
at one \((p,t_A)\), and after the known opposite-pair true completion
cap the loss is \(M^{o(1)}n^5/U^3\) relative to the positive C4 lower.
This leaves the full-original \(\pm S\) holes unchanged. No all-\(p\)
or constant-holonomy bound for the new operator is implied merely by
identifying the fields in (5).

## 3. The literal character on one genuinely fixed-score site axis

Fix any good \(p>3\) and nonzero \(D,D'\in\mathbf F_p\), allowing
\(D'=D\). Sum the original
\(K_\chi(a,c)=\chi(\phi(a,c))\) over rows \(a\in C_D(\mathbf F_p)\),
columns \(c\in C_{D'}(\mathbf F_p)\); zero entries at the old bad
charts. Here only the isolated literal site factor is used, not \(H\).

The curves \(C_D,C_{D'}\) are geometrically integral by the simple
pole \((3s^2=4D/r-r^2-4\kappa)\) at \(r=0\). Their smooth projective
normalizations have genus at most one, even at singular score levels.
For \(a=(x,y)\) exclude the \(O(1)\) rows where either \(f(x)\) or
\(f(x)-D'\) is a critical value, a condition on finitely many \(x\)
and then at most three \(y\). Choose \(w_*\) over \(\bar{\mathbf F}_p\)
with \(f(w_*)=f(x)-D'\), so the candidate \(c_*=(x,w_*)\) lies on the
actual directed-score curve. Its three possible \(w_*\)'s are distinct.
One can require \(w_*\ne y\) and
\((x-w_*)^2\ne (x-y)^2D'/D\). If \(D'\ne D\), the first is automatic
and the second excludes at most two; if \(D'=D\), the excluded \(y\)
is already one of the at most two ordinary-determinant zeros.
The switched denominator at \(c_*\) is
\(-(w_*-y)f'(x)\ne0\). Thus \(\phi(a,\cdot)\) has a simple zero at
\(c_*\): \(u-x\) is a local parameter by \(f'(w_*)\ne0\), and the
head factor is simple by \(f'(x)\ne0\).

For this \(c_*\), only \(O(1)\) other rows \(b\in C_D(\mathbf F_p)\)
have any of their phase factors vanish there. In the two raw variables
of \(b\), head coincidence is vertical, the ordinary condition is a
proper quadratic, and the switch condition has cubic leading form
mixed in the two variables, not proportional to the score cubic.
Bézout with \(C_D\) gives at most \(9+6+9\) geometric possibilities.
Consequently for every other row \(b\), the literal ratio
\(\phi(a,\cdot)/\phi(b,\cdot)\) has a private simple zero and bounded
degree on the normalized \(C_{D'}\). A prescribed nonzero value of
this ratio has \(O(1)\) outputs, uniformly in both scores and all
good primes. Native root uniqueness transports such site statements
to the bank without a new lift.

For each nonprincipal \(\chi\) of order \(d>1\) the same ratio is
not a geometric \(d\)-th power by the simple zero. The tame Kummer
character on the normalized curve is geometrically nontrivial and has
bounded conductor (boundedly many literal zeros/poles). The Artin
character square-root bound on curves applies, with finitely many
chart/nodal points removed at \(O(1)\) cost; see
[Weil's original paper](https://doi.org/10.1073/pnas.34.5.204) and
[Farashahi–Fouque–Shparlinski–Tibouchi–Voloch, §4 Lemma 1](https://www.normalesup.org/~tibouchi/papers/welldistributed.pdf#page=8).
Each such Gram entry is \(O(\sqrt p)\); there are only \(O(p)\) bad
ordered row pairs including the omitted critical rows, with trivial
bound \(O(p)\). As there are \(O(p)\) rows and \(O(p)\) columns, this
yields
\[
 \|K_\chi\|_{\mathrm{op}}\le \|K_\chi\|_{S_4}\ll p^{3/4}.
\]
The bound transports to row/column compressions and diagonal
marginal weights, not to a character-dependent arbitrary edge mask.

For arbitrary **static** scalar matrices \(W\) with
\(|W_{a,c}|\le\sqrt{b_a c_c}\), set \(B=\sum b_a,\ C=\sum c_c\).
Before absolute values, character orthogonality says the true
averaged Schatten fourth counts phase-balanced four-cycles.
For a good ordered row pair, its constant relative-value fibres
are \(O(1)\), so the column-pair weight in a common ratio class
summed over all classes is \(O(C\|c\|_\infty)\). Bad ordered pairs
have combined weight \(O(B\|b\|_\infty)\).
Thus, with no primality averaging and with all original static masks,
\[
 \frac1{p-1}\sum_\chi\|W\chi(\phi)\|_{S_4}^4
   \ll B^2 C^2\left(\frac{\|c\|_\infty}{C}
                        +\frac{\|b\|_\infty}{B}\right).            \tag{6}
\]
In particular diffuse axes of size \(\asymp p\) give a genuine
\(p^{-1}\) factor. Formula (6) is an isolated one-axis estimate.
The full realigned B09 kernel still couples the axes through its
horizontal phase factors and through exact \(t_B\). One cannot
multiply two gains, discard those factors, or recover a positive
old-source lower using realignment alone.

[Exact regression](https://github.com/Su-long-ai/math/blob/8ca802d7e06448b013a60861525996734ef5e866/experiments/check_support_b09_real_transposition_and_fixed_curve.js):
all four realignments on two genuine twelve-root C4s check (1), (3),
and (4) over exact rational numbers. At \(p=113,t_A=15255\) the two
native transported pairs have \((H,H')=(53,22),(7,1)\), with \(t_B\)
a unit both times; this also cautions that being nonprincipal is not
preserved by a naked change of matching, since the gauges are real.
There are also 50872 tests of (2), 3468 private-point row checks and
46307 direct relative-fibre tests on fixed equal or different field
scores. The theorem does not rely on sampled rational
\(c_*\)'s; the private geometric points may lie in an extension.
