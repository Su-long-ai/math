# Pay long tilted fibres on their own common-pitch rows

**PROVED on the regular-offset family. The scalar target for arbitrary sets is OPEN.**
Let \(f(x)=a x^3+b x^2+c x+e\in\mathbb Z[x]\), \(a\ne0\), and put
\(L(x)=f'(x),\ B(x)=3ax+b\). Let \(X\subset[-M,M]\cap\mathbb Z\)
be covered by at most \(K\) arbitrary raw progressions
\(r_i+D_i[0,K-1]\) with positive steps and
\[
                  \gcd(D_i,L(r_i) B(r_i))\le M^{o(1)}.                 \tag{1}
\]
There is no cross-row assumption. As in the
[tilted moment strip](original-regular-offset-tilted-moment-strip.md),
for any desired \(M^\epsilon\) loss it suffices to impose \(M^\delta\)
in (1) with \(\delta>0\) sufficiently small. For \(|w_x|\le1\), let
\(F(v)=\sum_{x\in X}w_x e(v f(x))\). Then
\[
             \boxed{\quad \int |F|^8 \le M^{o(1)} K^{32/3} .\quad}       \tag{2}
\]
On \(|x|\ge K^3\) we have the stronger
\[
             \boxed{\quad \int |F|^8 \le M^{o(1)} K^{52/5} .\quad}       \tag{3}
\]
In particular at \(K\asymp \sqrt n,\ n=|X|\), the exponents of \(n\)
are \(16/3\) and \(26/5\), respectively, improving \(59/11\) and
\(21/4\). This remains a bound for the **whole** scalar moment with
holes and complex weights. Large singular dilations and the supply
of rows from an unrestricted excess are not addressed by this result.

The key is to use an old exception as a new test family. A long fibre
of the moment strip forces a root into a few genuine progressions
**with one common pitch** for each given chunk. Rather than sum their
eighth moments over chunks, we make a separate angle-wise choice for
each test and use Hölder on the contribution of one copy of its sum.
No relation between the pitches of different tests is needed.

## 1. Geometry of the exceptional roots

Use the same-sign shells, terminal classes \(x=s+mt\), assigned rows,
regular complementary sums \(F_i^\circ\), and coarse loss conventions
of [§2 of the strip argument](original-regular-offset-tilted-moment-strip.md#2-one-terminal-palette-both-derivatives-on-the-complementary-side).
In this proof \(\mathcal L\) absorbs an arbitrarily small power of \(M\);
this includes the **fixed** multiples of \(\eta\) from the regularity
cutoff, which are made as small as necessary before assembling the
terminal classes. We recall the needed conclusions for a class with
\(m_0\ge2\) retained roots on \(N\le |x|<2N\), and write \(N_*=N/m\).

* The sum \(F_*\) on this class dominates the shell amplitude at the
  assigned terminal angles up to \(\mathcal L\). For every fixed \(k\ge1\)
  we have \(\sum_* m_0^k\le\mathcal L K^{2k}\) over all possible classes.
* A nonsingleton inherited row of pitch \(mD\), where
  \(D=D_i/\gcd(m,D_i)\), has at most \(1+\mathcal L K/m\) consecutive
  indices before taking holes. Both \(\gcd(m,D)\) and
  \(\gcd(D,L(r)B(r))\) are at most \(\mathcal L\) for any true row root
  \(r\). In its complementary palette, \(y=s+mt_y\) satisfies
  \(\gcd(D,L(y)),\gcd(D,B(y))\le M^{3\eta}\); the corresponding sum
  \(F_i^\circ\) has modulus at least \(|F_*|/2\) on the terminal angles.

Take chunks of length at most \(H\) in the rows' own indices, with
\(2\le H\le K,\ H^3\le\mathcal L N_*\). Let \(R\) count the chunks,
and \(F_i\) be the actual sum on a chunk (we now index by chunks).
For a nonsingleton chunk starting at a true root \(r\), and \(1\le U\le C_f H\),
let \(E_i(U)\) consist of the regular complementary roots \(y\) such that
some integers \(u,v\) satisfy
\[
   1\le u\le C_f H/U,\quad |v|\le C_f H/U,\quad
   D\mid uL(y)-vL(r),\quad
    |uL(y)-vL(r)|\le C_f N mD H^2/U .                                  \tag{4}
\]
The fixed constant is large enough for the short-gap conclusion (13)
of the strip argument, including its implicit constants. For singleton
chunks use the full class as complementary palette and \(E_i(U)=\varnothing\).

**Cover.** Each \(E_i(U)\) lies in at most
\[
                         \mathcal L (H/U)^2                              \tag{5}
\]
actual progressions of length \(H\), all of pitch \(mD\).
For given \(u,v\), put \(g=\gcd(D,u)\).
As in the proof of (14) there, the congruence prescribes \(L(y)\)
modulo \(D/g\), if soluble. Its derivative \(2B(y)\) is regular up to
\(\mathcal L\), so there are at most \(\mathcal L\) possible \(t_y\)
classes modulo \(D/g\), using also \(\gcd(m,D)\le\mathcal L\).
Split each into \(g\) residue classes modulo \(D\).
The real inequality puts \(y\) into an interval of length
\(O_f(mD H^2/(uU))\), by monotonicity and \(|L'|\asymp_f N\).
In each class this uses \(O_f(1+H/(uU))\) rows of length \(H\).
With \(J=C_f H/U\), sum over \(u,v\) using
\[
               \sum_{1\le u\le J}\frac{\gcd(D,u)}u\le\mathcal L,\qquad
               \sum_{1\le u\le J}\gcd(D,u)\le\mathcal L J .
\]
This proves (5); in particular the common pitch is not lost by
using a different \(u\) for each root.

Put \(B_i(U;v)=\sum_{y\in E_i(U)}w_y e(v f(y))\).
The [common-pitch theorem](original-common-pitch-raw-rows-square-root-eighth.md)
on (5) gives
\[
           \int|B_i(U;v)|^8\,dv
                 \le\mathcal L m_0^4 \left((H/U)^4+H(H/U)^2\right).
                                                                         \tag{6}
\]
This is a separate estimate for every chunk, **not** for their union.

## 2. Truncate the mixed contraction at any chosen length

For a fixed chunk let \(G_{i,U}=F_i^\circ-B_i(U)\). We claim that for
all \(1\le U\ll_f H\)
\[
               \int |F_i|^4 |G_{i,U}|^4
                         \le\mathcal L(H^2 m_0^2+ U m_0^3).               \tag{7}
\]
Indeed in the full-circle nonnegative test we can majorize by unit
weights. In a proper 2+2 chunk word prescribe the first moment \(h\)
and the last complementary root \(y\) after the other three are fixed.
The strip proof, (4) and (11) there, leaves at most \(\mathcal L\)
choices of the remaining two moments and the actual word.
For the possible points \((y,h)\), there are \(\mathcal L\) possible
residues of \(t_y\bmod D\). Within one residue the rank-two count is
\(\mathcal L\), and a rank-one fibre of more than \(\mathcal L U\)
points would give (4) on every one of them by the shortest-gap argument
there. A vertical gap has only the subpower exception already paid there.
Thus the complementary restriction to the complement of \(E_i(U)\)
gives at most \(\mathcal L U\) choices. One can count the triples
arbitrarily, without minimizing over the four slots.
For a crossed repeat, exactly as in §5 there, the cost is at most
\(\mathcal L H m_0\) times the square root of the same unit-weight
test, using the complementary fourth moment. Absorb it. The same
statement covers a singleton chunk by that fourth moment alone.
For \(U>C_fH\) take the exceptional set empty; (7) with a constant
multiple of \(H\) on the right follows by the same count using
\(|h|,|t|\ll_f H\) on a line.

## 3. Separate the bad angles without paying the whole number of tests

Let \(\Theta_*\) be the terminal-angle set and
\(T_*=\int_{\Theta_*}|F_*|^8\). Choose a base length
\(1\le V\le\sqrt H\). For each chunk independently use thresholds
\(V,2V,4V,\ldots\) up to the first one exceeding \(C_fH\).
If \(|B_i(V)|<|F_*|/4\) we use \(G_{i,V}\) directly. Otherwise take
the largest threshold \(U\) with \(|B_i(U)|\ge |F_*|/4\).
We ignore angles with \(F_*=0\); in the latter case this choice gives
\[
                  |F_*|\le 4|B_i(U)|,\qquad |F_*|\le4|G_{i,2U}|.
\]
The first case gives \(|F_*|\le4|G_{i,V}|\). No monotonicity of the
moduli of the signed subsums is needed.

Now \(T_*\le\sum_i\int_{\Theta_*}|F_*|^7|F_i|\).
On any one of these separate angle pieces \(\Omega\) use
\[
 \int_\Omega |F_*|^7 |F_i|
 \le\left(\int_\Omega |F_*|^8\right)^{3/4}
      \left(\int_\Omega |F_*|^4 |F_i|^4\right)^{1/4}.                    \tag{8}
\]
For the first case the two inputs cost \(T_*\) and
\(\mathcal L (H^2m_0^2+V m_0^3)\), respectively.
In the other cases use (6) on the first factor and (7) at \(2U\)
on the second. The product bound from these two estimates decreases
geometrically for \(U\ge V\): doubling \(U\) divides the expression
in parentheses in (6) by at least four and grows (7) by at most two.
At \(V\le\sqrt H\) the fourth power term in (6) dominates.
Consequently if \(A=H^2m_0^2+V m_0^3\), we have
\[
 \begin{split}
 T_* &\le\mathcal L R \big(T_*^{3/4} A^{1/4}
                    +m_0^3(H/V)^3 A^{1/4}\big),\\
 T_* &\le\mathcal L \big(R^4 A+
                     R m_0^3(H/V)^3 A^{1/4}\big).                       \tag{9}
 \end{split}
\]
Here the second line follows by absorbing the first term or using
that the second pays at least half the left side.

## 4. Exponents

Up to rounding, set \(H=K^\alpha,\ V=K^\nu,\ R\ll K^{2-\alpha}\).
There are at most \(K\) original rows of at most \(K\) indices each,
so the chunk bound holds also after taking any terminal class.
If shorter chunks are used uniformly in a class, (9) needs only upper
bounds on the right. In fact the proof of (9) remains valid with \(H\) replaced by any
larger upper bound in (6) and (7), and the \(V\) chosen for that
larger bound: if \(V\gg H\) the exceptional set is simply empty and
the first case suffices.

Summing (9) over all terminal classes uses
\(\sum_* m_0^k\le\mathcal L K^{2k}\), including real \(k\ge1\);
by subadditivity of the fourth root one can sum the two parts of
\(A^{1/4}\) separately. For the exponent computation it therefore
suffices to put \(m_0=K^2\), so \(A\ll K^{6+\nu}\).
The resulting exponent bound is
\[
              \max\{14-4\alpha+\nu,\ 19/2+2\alpha-11\nu/4\}.
\]
For (2), use the single-row estimate
\(\mathcal L m_0^4(1+N_*)\) when \(N_*<K^{8/3}\).
This alone costs at most \(\mathcal L K^{32/3}\) in sum.
Otherwise take \(\alpha=8/9,\ \nu=2/9\). Both exponents are \(32/3\),
and \(H^3\le N_*\).

For (3), take one chunk per inherited row. If none has two points,
\(m_0\le K\), and its full moment is \(\le\mathcal L m_0^6\)
by the binary fourth-moment bound and the trivial maximum.
Otherwise the actual maximum inherited length is
\(\le\mathcal L K/m\) and its cube is \(\le\mathcal L N_*\),
since \(N\gg K^3\). Apply (9) with upper parameters
\(\alpha=1,\ \nu=2/5\). Both exponents are \(52/5\).
Singleton terminal classes, the bounded central segment, shell summation,
and the initial descent losses are as in the strip proof, each absorbed
in \(M^\epsilon\). This proves the two bounds.

[Finite check](../experiments/original_short_slope_amplitude.py):
composite strides, actual slope subsets, physical progression covers,
unit-word contractions and the signed angle choices in (8). This is
only a regression, not the proof of (2) or (3).
