# A genuine same-native-prime fourth surplus with a shared erased score

The depth-two source also produces a different short-gluing
output: the two witnesses can carry the **same** native prime.
All four true output chords then carry its square, not just
two. Although the erased roots no longer follow from CRT,
the erased true nonzero **score** still recovers them at
divisor cost. This avoids an extra factor of the light-cell
capacity in each erased root.

## 1. Same-prime weighted extraction and exact recovery

Use the ordered actual source notation and parameters of
[the nearby-prime gluing](two-short-opposite-chords-from-shared-own-state-gluing.md).
In particular let \(M\asymp n^2\), \(Q=n^{1/2+\beta}\),
\(\mu\ll M^\eta n/Q\), and let \(H\gg M^{-\eta}n^{3+\varepsilon}\)
be the true depth-two source after the genuine zero-ordinary
defect deletion, \(\varepsilon>0\). We do **not** narrow the
native prime band here. At a fixed \((p,r;x,u)\), let a source
record consist of the actual roots \((y,c,v,d)\) with
\[
 f(x)+f(c)+f(v)=f(y)+f(u)+f(d),\qquad
 r^2\mid x-y,\ c-u,\ v-d,\qquad
 p\mid x-u,\ y-v,\ c-d .
\]
All roles in a record are distinct and all required gaps
nonzero. The same actual input and genuine lightness apply
to every prime. Use the same common nonzero-sign injective
piece of \(f(X)=X^3+kX\). All sharp margins below absorb
subpower factors.

One may attach any deterministic simultaneous \(J\)-tag
of the completed record. For example tag both signed
normalized mate gaps by bins of width
\(O((M/Q^2)n^{-\nu})\), costing \(J\ll n^{2\nu}\);
tagging both completed \(p\)-rows costs an additional
\(O(P^2)\) if desired. At a fixed \((x,u)\) the actual
\(p\) attaches from \(x-u\ne0\). Thus there are at most
\(O(M^\eta n^2 QJ)\) occupied \((p,r;x,u,\mathrm{tag})\)
classes. For actual weights in \([0,1]\), Cauchy gives at
least \(M^{-\eta}H^2/(n^2QJ)\) weighted ordered pairs of
records sharing that entire class.

Compared to one fixed record in the pair, specifying
one of its four outside roots in any named role of
the second costs \(O(M^\eta\mu)\) second records.
Indeed, if it is a mate \(y',c'\), choose the other
mate in its true light row and use the remaining
nonzero binary difference. If it is \(v'\) or \(d'\),
choose \(c'\) in its actual light row, and the
remaining two unspecified real roots have a fixed
binary sum or difference. A zero difference is
excluded by true distinctness and injectivity;
a zero same-sign sum satisfies the definite equation
\(s^2-st+t^2=-k\), which is divisor-thin in the
nonzero-height genuine case. Thus all such repetitions,
including the identical records, cost
\(O(M^\eta H\mu)\) in weighted mass. This is power-small
if \(J\le n^\jmath\) with \(\jmath<\varepsilon\).

For either naming of the two different records
write the short opposite pairing of the output as
\[
 (c,c'),\quad(y',y),\quad(v,d),\quad(d',v') .
\]
These are eight distinct actual roots, the sum of their
four directed cubic scores is zero, and each directed
ordinary gap is genuinely divisible by the **same**
\(r^2\). In particular its same-prime partial fourth
moment is an ordinary positive exact count. Under the
two mate-gap bin tags the first two gaps have physical
size \(O(Mn^{-\nu})\); if the two actual \(p\)-row tags
are also included, both short gaps are divisible by
\(pr^2\). The long pairs also have the original two
opposite own \(p\)-row roles.

A specified ordered eight-output and its first four-root
retained half determine the **exact**
\[
 D=f(y)+f(d)-f(c)-f(v)=f(x)-f(u)\ne0.
\]
The first equality is an evaluation at four genuine
retained roots, not a replacement by their score modulo
\(r^2\). The binary factorization
\[
 f(x)-f(u)=(x-u)(x^2+xu+u^2+k)
\]
then gives \(O(M^\eta)\) ordered possibilities for
\((x,u)\); the residual quadratic is definite at each
nonzero signed divisor \(x-u\). The native \(r\) and
the own \(p\) attach by actual nonzero gaps, and each
tag is determined by the reconstructed record. Thus
weighted duplicate removal loses at most a subpower,
without a \(\mu^2\) charge. There are
\[
             \boxed{\quad
             \gg M^{-\eta}\frac{H^2}{n^2QJ}
             \gg M^{-\eta}\frac{n^{4+2\varepsilon}}{QJ}
             \quad}                                           \tag{1}
\]
distinct labelled outputs, up to the fixed orientation
convention. This does not assert a new eight-root
subcount of the original fifth-threshold magnitude.

## 2. True scale and unconditional nondegeneracies

Write \(W_r\) for the full number of genuine ordered
nonzero depth-two native chords on the original usable
light roots at \(r\), allowing a bounded number of
roles. The absolute binary divisor property gives
\(\sum_r W_r\ll M^\eta n^2\), since \(r^2\) divides
a real nonzero gap. Lightness gives
\(W_r\ll n\mu\), so
\[
                 \sum_r W_r^2\ll M^\eta n^4/Q .               \tag{2}
\]
This is the relevant raw diagonal upper, a factor
\(n^{2\varepsilon-\jmath-o(1)}\) below (1).
It is also a deletion budget for any of the following
true pair degeneracies among the four output chords.
When completing from an output the erased score and
own labels are restored as above, so these deletions
do not pay a separate own-prime band.

* A pair of exact cubic scores sums to zero. After
  exposing one of its actual chords, the other has
  only \(M^\eta\) possibilities. Expose a third
  actual native chord, then recover the fourth from
  its exact nonzero score.
* For the true directed lengths \(h_i\) and centers
  \(S_i\), a pair satisfies \(h_i S_i^2+h_j S_j^2=0\).
  Since \(S_i,S_j\ne0\), write
  \(h_i=g a^2,h_j=-g b^2\), \(a,b>0\) coprime and
  \(g\ne0\) signed, so \(S_i=bT,S_j=aT\) (common
  signs). Exposing actual chord \(i\), the choices
  of \(a^2\mid h_i\) and \(b\mid |S_i|\) give all
  genuine chord \(j\) at divisor cost. Complete as
  in the previous bullet.

Consequently all two-chord subtotals and all two-center
norms may be required nonzero. For any such pair, its
true ratio \(h_i/h_j\), if supplied after exposing the
other two actual chords, completes it at divisor cost:
write \((h_i,h_j)=(a z,b z)\) with coprime prescribed
\(a,b\ne0\); the known actual nonzero pair subtotal is
divisible by \(z\), and then its fixed nonzero binary
center norm supplies both centers. The indefinite
norm case is allowed: the signs of the fields and
the height of their discriminants can vary, and
bounded-height units contribute only \(O(\log M)\).
Thus an arbitrary \(J_1\)-list of such ratios after
those two real pins costs \(O(M^\eta J_1 n^4/Q)\).
There is no automatic small ratio list.

One may also insist the two normalized mate-gap
directions are nonparallel as **rational** directions.
At a fixed first source record, \((p,r;x,u)\), and a
prescribed exact determinant
\[
 D_*=(c'-u)(y-x)/r^4-(y'-x)(c-u)/r^4 ,
\]
choose actual \(c'\) in its true native row (\(\mu\)
choices); the nonzero \(c-u\) then determines \(y'\),
and the last true binary score completes the record.
A \(J_2\)-menu of these determinants costs
\(O(M^\eta H\mu J_2)\), negligible when
\(JJ_2\le n^{\varepsilon-\xi}\) with fixed
\(\xi>0\). In particular \(D_*=0\) is unnecessary.
This does not show the determinant is a native unit.

## 3. What the ambient fourth estimate does not supply

The [quadratic lattice envelope](ambient-native-fourth-via-quadratic-lattice-envelope.md)
gives \(M^\eta K^2 L^3\) at a fixed gap pitch and a
center pitch with **one prescribed center class for
each length**. Here \(r^2\) is a real common gap pitch,
so \(L\asymp M/Q^2\). Without controlling the actual
center classes, one may only take \(K\asymp M\);
the resulting per-prime upper \(M^\eta M^5/Q^6\)
does not even approach the summed target (2).
At an already fixed true native row the center is
known modulo \(r^2\), so one can take \(K\asymp L\);
but the actual four output chords are not in one
known native row, nor do we have one prescribed
center class for each length. Minkowski over the
existing rows does not supply the missing saving.
The optional short tags do not change this problem
for the two retained long native chords.

This reduction therefore leaves an actual off-diagonal
depth-two fourth mean, now with a genuine exact
shared-anchor binary score, rather than proving its
necessary upper. It does not merge this score into
an arbitrary formal modular completion.
