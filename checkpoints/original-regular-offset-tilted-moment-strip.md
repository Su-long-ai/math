# A tilted moment strip for unrelated pitches with regular offsets

**PROVED for this family. The unrestricted scalar problem remains OPEN.**
Let \(f(x)=a x^3+b x^2+c x+e\in\mathbb Z[x]\), \(a\ne0\). Write
\(B(x)=3ax+b\) and \(L(x)=f'(x)\).
Let at most \(K\) arithmetic rows
\[
                    r_i+D_i[0,K-1],\qquad D_i>0
\]
cover \(X\subset[-M,M]\cap\mathbb Z\), with \(K,M\ge 2\).
Holes, overlaps, unrelated offsets and unrelated pitches are allowed.
Suppose **each row is regular at its own pitch**, in the sense
\[
                        \gcd(D_i,B(r_i)L(r_i))\le M^{o(1)} .             \tag{1}
\]
For example the gcds can all be one. There is **no** coprimality
assumption against other rows' pitches. For arbitrary complex weights
\(|w_x|\le1\), write \(F(\theta)=\sum_{x\in X} w_x e(\theta f(x))\).
Then
\[
 \boxed{\quad \int_{\mathbb T}|F|^8\le M^{o(1)}K^{118/11}. \quad}       \tag{2}
\]
If every retained \(|x|\ge K^3\), the stronger bound is
\[
 \boxed{\quad \int_{\mathbb T}|F|^8\le M^{o(1)}K^{21/2} .\quad}          \tag{3}
\]
The first assertion can equivalently use the following quantifiers:
for every \(\epsilon>0\) some \(\delta>0\) suffices in (1) with
\(M^\delta\), giving an \(O_{f,\epsilon}(M^\epsilon)\) multiplier
in (2), and likewise in (3).

In particular, at \(K\asymp\sqrt n\), \(n=|X|\), this is \(n^{59/11}\)
up to the height loss, and \(n^{21/4}\) on the high tail, as compared
with [\(n^{11/2}\) without regular offsets](original-unrelated-pitch-terminal-descent.md).
The proof keeps both a real strip **and** a linear congruence tying a
true complementary root to the first, signed row moment. It does
not pay for the diagonal of a row's lag square. At the opposite extreme
\(f=x^3,\ r_i\equiv0\bmod D_i\), large dilation rows need not meet
(1); no claim about removing (1) is made here.

## 1. A proper row word has low multiplicity at three moments

Take \(u,v,w,z\in[0,H]\cap\mathbb Z\) and prescribe
\[
         h_j=u^j+v^j-w^j-z^j,\qquad 1\le j\le3.
\]
Call a word proper when \(\{u,v\}\cap\{w,z\}=\varnothing\); repetitions
on one side are allowed. There are at most \(H^{o(1)}\) proper words
for each prescription (with \(1+H\) understood for bounded \(H\)).
Indeed put \(h=h_1,\ q=h_2,\ c'=h_3,\ S=u+v\). Then
\[
    h^2(w-z)^2-(hS-q)^2=h(4c'-h^3)/3-q^2.                              \tag{4}
\]
This follows on inserting the pair sums \(S,S-h\) and differences
\(u-v,w-z\) into the second and third moments.
If \(h\ne0\), a zero right side would make one of \(w,z\) equal to
\(S-(h+q/h)/2\). This is also one of \(u,v\), since
\(h^2(u-v)^2=(h(S-h)-q)^2\) in that case. Otherwise signed divisors
in (4) determine \(S,w-z\), and the second moment determines
\((u-v)^2\). For \(h=0\) one must have \(q\ne0\), or the unordered
pairs coincide. Now \((u-v)^2-(w-z)^2=2q\) and \(2c'=3S q\).
This gives the same bound.

## 2. One terminal palette; both derivatives on the complementary side

Write \(\mathcal L\) for a changing factor absorbed in an arbitrarily
small power of \(M\). If \(K>M\) the trivial bound suffices, so
take \(K\le M\). Assign roots once to the covering rows.
Work on a sufficiently large dyadic same-sign shell
\(N\le |x|<2N\), so that \(|L(x)|\asymp_f N^2\) and
\(|B(x)|\asymp_f N\) throughout the corresponding interval.
The bounded middle segment and the logarithmic assembly of shells
are harmless by Minkowski.

Use the [terminal descent, §§1–2](original-unrelated-pitch-terminal-descent.md)
with the following explicit choices. At an angle start with the full
shell. In a class \(x=s+m t\), pass to a nonempty subprogression
\(t\equiv v\bmod d\), \(d\ge M^\eta\), whenever **all its retained
roots** have \(d\mid L(x)B(x)\) and its amplitude is at least
\(M^{-\zeta}\) times the current amplitude. Stop at a singleton or
when no descent is possible, ignoring angles of zero initial amplitude.
For fixed small \(\eta>0\) and sufficiently small \(\zeta>0\), the
previous argument applies verbatim: at most \(J=\lceil3/\eta\rceil+2\)
steps, amplitude loss at most \(M^{J\zeta}\), and each root belongs
to at most \(\mathcal L\) possible terminal classes since
\(m\mid |L(x)B(x)|^J\). In particular with \(n_*\) the counts on
those classes we have
\[
                      \sum_* n_*^k\le\mathcal L K^{2k}
                                \quad(k\ge1\text{ fixed}).               \tag{5}
\]
The estimates only need the family of possible classes, not one
fixed choice across all angles.

Fix one such class with \(n_*\ge2\); let \(F_*\) be its sum.
Write \(N_*=N/m\) and use \(t\) as the new integer variable.
Every nonempty row in it has inherited step
\(D=D_i/\gcd(D_i,m)\) on the \(t\)-line. Crucially,
\[
       \gcd(m,D_i)\le\mathcal L,\quad
       \gcd(D_i,L(x)B(x))\le\mathcal L \quad(x\text{ on row }i),         \tag{6}
\]
by the product-divisor rule of the descent and (1), since all
original row points have the same residues modulo \(D_i\).
In particular the inherited row has length at most
\(1+\mathcal L K/m\) in its own progression indices. Original singleton
rows can be assigned step one when necessary.

For each inherited row, form \(F^\circ_i\) from \(F_*\) by removing the
roots \(y\) for which either
\[
             \gcd(L(y),D)>M^{3\eta}
                 \quad\text{or}\quad \gcd(B(y),D)>M^{3\eta}.             \tag{7}
\]
At terminal angles
\[
                             |F^\circ_i|\ge |F_*|/2 .                     \tag{8}
\]
Here are the details to ensure this extension of the descent is
legitimate. Expand each bad indicator by divisor Möbius inversion
as in the previous descent. Every nonzero coefficient uses a divisor
\(d\mid D\) exceeding \(M^{3\eta}\), and the total absolute coefficient
cost is \(\mathcal L\). The roots satisfying \(d\mid L(y)\) are a
disjoint union of \(\mathcal L\) whole classes in \(y\) of moduli
dividing \(d\), each at least \(\gg_f\sqrt d\), by completing the
square as in §1 there; \(d\mid B(y)\) uses linear classes of moduli
\(\gg_f d\). Substitution \(y=s+mt\) loses at most \(\gcd(m,D)\)
in precision, so by (6) each remaining class has modulus at least
\(M^\eta\) on the \(t\)-line, for sufficiently large \(M\). In the
intersection term use the least common multiple of the two moduli;
it divides the product \(L(y)B(y)\) at each retained root.
The sum of all these subsums has modulus at most
\(\mathcal L M^{-\zeta}|F_*|\), proving (8). The small losses involving
(1) in this paragraph can be made smaller than \(\zeta/2\) after
\(\eta,\zeta\) are chosen. In particular no simultaneous deletion of the
union over \(i\) has been made.

## 3. One chunk, its fourth complementary slot, and a planar lattice

Split inherited rows into chunks of at most \(H\) consecutive indices
in their own progression, without filling any holes. For this section
suppose \(H^3\le \mathcal L N_*\) and \(2\le H\le K\).
Write the actual points in a nonsingleton chunk as
\(r+mD u,\ 0\le u<H\), choosing \(r\) to be its first retained point.
For one 2+2 word in the chunk, the exact score is
\[
       mD L(r)h+(mD)^2B(r)q + a(mD)^3 c',
             \qquad |h|\ll H,\quad |q|\ll H^2,\quad |c'|\ll H^3.         \tag{9}
\]
After fixing any three complementary roots, the last complementary
root \(y=s+m t_y\) must thus satisfy, possibly after changing all
three moment signs,
\[
           f(y)-C=mD L(r)h+(mD)^2B(r)q+a(mD)^3 c'                       \tag{10}
\]
for a fixed \(C\). We impose (7)'s regularity on all four complementary
roots, not on the moment indices. For any given \(y,h\), the number of
possible pairs \(q,c'\) is
\[
           \ll 1+\frac{H^3\gcd(B(r),a mD)}{|B(r)|}
                       \ll \mathcal L(1+H^3/N_*)\ll\mathcal L .         \tag{11}
\]
Indeed the solutions for \(c'\) have step \(|B(r)|/\gcd(B(r),a mD)\).
We used (6) and \(|B(r)|\asymp_f N\).

Fix the triple and consider possible \(y\bmod D\). Since \(f(y)\)
is prescribed modulo \(D\) and \(\gcd(L(y),D)\le M^{3\eta}\), there
are at most \(\mathcal L M^{3\eta}\) residues, by the
[derivative inverse, §4](original-unrelated-pitch-terminal-descent.md).
They give at most \(\mathcal L M^{3\eta}\) possible \(t_y\bmod D\)
by (6). In one such class choose one actual solution \(y_0,h_0\)
and write \(y=y_0+mD t\). The range of the *actual* score (9) is
\(O_f(N^2 mD H)\), by the derivative bound on the chunk. Thus
\(|t|\ll_f H\), by monotonicity on the whole shell.
Subtracting (10) for these two solutions gives
\[
 \begin{split}
       L(y_0)t-L(r)(h-h_0)&\equiv0\bmod D,\\
       |L(y_0)t-L(r)(h-h_0)|&\ll_f N mD H^2.                            \tag{12}
 \end{split}
\]
For the inequality use \(|y-y_0|\ll_f mD H\) and the second derivative
bound on the segment. The cubic term on the right is also
\(O_f(N(mD)^2H^2)\): use the **actual** occupied chunk span if
\(mD H>N\), since every index is then \(\ll_f N/(mD)\).
This matters for chunks with very few hits.

The lattice in (12) has determinant
\(D/\gcd(D,L(y_0),L(r))\ge D/\mathcal L\). Its strip inside
\(|t|\ll_f H\) has area \(O_f(D H^3/N_*)\).
If the solution points have affine rank two, there are only
\(\mathcal L\) of them: triangulate their convex hull with these
points as vertices, with collinear boundary points included.
Each triangle has area at least half the lattice determinant, and
there are at least the number of points minus two triangles.

Otherwise if there are \(U\ge2\) such points, their span is a line.
The shortest consecutive gap on it is a nonzero integer pair
\((u,v)\), with
\[
      |u|,|v|\ll_f H/U,\qquad
      D\mid uL(y)-vL(r),\qquad
      |uL(y)-vL(r)|\ll_f N mD H^2/U .                                   \tag{13}
\]
Indeed the total span of the line in each of the three real forms
\(t,h,L(y_0)t-L(r)h\) bounds its shortest gap times \(U-1\).
Replacing \(L(y_0)\) by \(L(y)\) for **any solution on the line**
preserves the congruence and changes the error by
\(O_f(|u|N mD H)\). The case \(u=0\) gives
\(|v|\ge D/\mathcal L\) by (6), so \(U\ll_f\mathcal L H^2/N_*\)
by the inequality in (13). Thus for \(U\) exceeding the subpower
exceptions we may take \(u>0\).

## 4. Pay a short slope only where the actual root lies

For fixed \(r,D\), let \(\mathcal B_U\) be the set of complementary
roots satisfying (13) with some \(u>0\). For \(2\le U\ll H\),
\[
                        |\mathcal B_U|
                    \ll_f \mathcal L M^{3\eta} H^3/U^2 .                 \tag{14}
\]
In fact \(u\le C_f H/U\) and there are at most \(O_f(H/U)\)
possible \(v\)'s for each \(u\). For fixed \(u,v\), the congruence in (13),
if soluble, prescribes \(L(y)\) modulo \(D'=D/\gcd(D,u)\).
The derivative of \(L\) is \(2B\); by (7) the derivative inverse
gives at most \(\mathcal L M^{3\eta}\) residues for \(y\bmod D'\),
and (6) gives the same bound for \(t_y\bmod D'\). The real inequality
puts \(y\) in an interval of length \(O_f(mD H^2/(uU))\) since
\(|L'(y)|\asymp_f N\) on the shell. Thus the cost for \(u,v\) is
\[
                 \ll_f\mathcal L M^{3\eta}
                       \left(1+\frac{\gcd(D,u)H^2}{uU}\right).
\]
Use \(\sum_{u\le C_f H/U}\gcd(D,u)/u\le\mathcal L\) by summing first
over divisors of \(D\). This proves (14).

For an eligible complementary quadruple and specified first moment, order its four slots by
the number of distinct solution points in the class of §3 obtained by singling
out that slot, keeping the other three fixed. Take a slot with the
**smallest** number, say in a dyadic range \([U,2U)\).
If \(U\) exceeds the subpower exceptions, every other root has
its own certificate (13) with this same threshold \(U\). Thus the
number of possibilities for the three roots is at most
\(\min(n_*,\mathcal L M^{3\eta} H^3/U^2)^3\). For each such triple
there are at most \(\mathcal L M^{3\eta}\) residue classes to check
and at most \(2U\) possibilities for the selected slot and \(h\)
in each relevant class. The estimate still holds up to a factor four
for the choice of the smallest slot. For the small \(U\) or rank-two
cases, just use \(n_*^3\) for the triple count.
By (11), §1 and dyadic summation, the total number involving a proper
row word is at most
\[
               \mathcal L M^{12\eta}
                   \big(n_*^3+n_*^{5/2} H^{3/2}\big),                    \tag{15}
\]
using \(U\min(m,H^3/U^2)^3\le m^{5/2}H^{3/2}\). Notice that
(14) alone, without minimizing over the actual four slots, would
not justify this conclusion.

## 5. The diagonal and the final exponents

Let \(F_C\) be the sum over the chunk. The integral
\(\int |F_C|^4 |F_i^\circ|^4\) is bounded above by the same integral
with all weights one on their respective supports; call the latter
\(Z_C\). Terms with a crossed repeat on the row side cost at most
\(4H\int |F_C^{(1)}|^2 |(F_i^\circ)^{(1)}|^4\), using superscript
\((1)\) for unit weights. By Cauchy this is at most
\(\mathcal L H n_* \sqrt{Z_C}\) since the complementary fourth moment
is at most \(\mathcal L n_*^2\) by the nonzero binary divisor estimate.
Absorbing and using (15) gives
\[
                  Z_C\le \mathcal L M^{12\eta}
                  (H^2 n_*^2+n_*^3+n_*^{5/2}H^{3/2}).                  \tag{16}
\]
This also covers singleton chunks directly by the fourth moment.
If there are \(R_*\) chunks, Jensen gives
\(|F_*|^4\le R_*^3\sum_C |F_C|^4\). Multiply this by \(|F_*|^4\)
and integrate on terminal angles. Use (8) separately for each
nonnegative summand and extend its integral to the full circle;
(16) therefore gives the bound \(16R_*^3\sum_C Z_C\).
No discarded sets have been merged, and the signs were removed
only in the full-circle test.

For (2), when \(N_*<K^{30/11}\), the original terminal class is
itself in a single common-pitch row of pitch \(m\) and length
\(O(1+N_*)\). Hence its whole eighth moment is at most
\(\mathcal L n_*^4(1+N_*)\) by the
[common-pitch estimate](original-common-pitch-raw-rows-square-root-eighth.md).
Summing these terms by (5) costs \(\mathcal L K^{118/11}\).
Otherwise take \(H=\lfloor K^{10/11}\rfloor\),
so \(R_*\ll K^{12/11}\), \(H^3\le N_*\).
Summing (16) and the Jensen factor by (5) costs at most
\[
         \mathcal L M^{12\eta} K^{48/11}
                     (K^{4+20/11}+K^6+K^{5+15/11})
                   \ll\mathcal L M^{12\eta} K^{118/11}.
\]
For (3), if each inherited row has only one retained point, the
class has at most \(K\) points and its eighth moment is at most
\(\mathcal L n_*^6\). Otherwise take \(H\le K\) the largest actual
inherited row length (in its own indices). Then \(R_*\le K\).
By (6) and the existence of at least one nonsingleton inherited row
we have \(m\le\mathcal L K\), so \(H\le\mathcal L K/m\) and
\(H^3\le\mathcal L N_*\) since \(N\gg K^3\).
The last term of (16) now gives \(K^4 K^{5}K^{3/2}=K^{21/2}\),
and the other two are smaller, again summing with (5).
Here (5) for nonintegral positive \(k\ge1\) follows directly by
the same per-root multiplicity bound. Singleton terminal classes cost
only \(\mathcal L K^2\).

Finally choose \(12\eta+8J\zeta<\epsilon/2\), and absorb the remaining
divisor factors, logarithms and small powers in (1) into \(M^\epsilon\).
This proves the assertions. These are upper bounds for the **whole**
scalar moment on the specified families, not a claim that an excess
must supply such a cover.

[Finite check](../experiments/original_tilted_moment_strip.py):
moment multiplicities, actual signed strip labels, short lattice
directions, and true complementary pairs. It is not a proof of the
asymptotic estimates.
