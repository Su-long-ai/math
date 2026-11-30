# Two missing actual turns recovered from both column moments

This uses the **two** square voltages and the common cubic
voltage of the [true pinned length cycles](pinned-length-graph-true-voltage-cycles.md).
A real cycle can now be recovered from \(k-2\) of its \(A\)-turns,
with at most \(O(M^\eta n/P)\) extra choices, rather than from
\(k-1\) true \(A\)-turns. Thus the aggregate upper is
\[
              O_{k,\eta}\left(M^\eta\,\frac nP
                                          \sum_q J_q^{k-2}\right),
 \tag{1}
\]
where \(J_q\) is the true ordinary turn population from the
length-cycle note. This improves that note on each large-\(J_q\)
range. It is still not a full comparison with the projected
lower for a general small eighth-moment excess.

Work on the positive pure-cube depth-two branch, with
\(k\ge6\) fixed, real \(p\)-light caps and distinct underlying
signed lengths on each side. The chosen cycles have pairwise
distinct exact A cubic scores, one fixed nonzero shift
\(D=X-Y=z_B^3-z_A^3\), and both columns' exact alternating
square and cubic balances. In the signed cycle order label
the A vertices \(A_j\), with B vertices \(B_{j-1},B_j\)
on its two sides, and choose \(+\) for the edge on the
left of each A vertex and \(-\) for the edge on its right.
Then edge signs are opposite at every B vertex as well.

## 1. Choose two actual holes without a length resonance

Let \(h_j\) denote the actual signed length at \(B_j\).
If the A-turn at \(A_j\) is omitted, the two unknown B
chords incident to it give weights \(+h_{j-1},-h_j\)
in their column moments. Define
\(\Delta_j=h_{j-1}-h_j\ne0\), by distinct underlying
B lengths. The three A positions \(1,3,5\) are pairwise
nonadjacent for \(k\ge6\). Their \(\Delta\)'s cannot
have every pair sum zero: this would give all three
zero in characteristic zero. Thus one of these
three choices of two omitted A vertices gives four
distinct boundary B positions with
\[
            A_{\rm tot}=h_{j-1}-h_j+h_{l-1}-h_l\ne0 .
 \tag{2}
\]
We may encode that bounded choice in the cyclic record.
This resonance exclusion is a consequence of **actual**
length distinctness and cyclic order, not a geometric
assumption on an arbitrary list of coefficients.

Supply all the other, true ordered A-turns. Every B
turn between two supplied A-turns is recovered up
to divisor multiplicity from the nonzero difference
of the two known adjoining A scores:
\(Y_+-Y_-=X_+-X_-\), and at a fixed true B length this
factors as in the length-cycle note. Since \(k\ge6\),
there is at least one such fully recoverable B-turn.
One of its real edges determines \(D\), then the
actual pair \(z_A,z_B\) by the nonzero binary cubic
difference, and \(p,q\) by the actual contact gaps.
Their sizes and divisor multiplicities are fixed-band
ones as before; in particular no free \(P\) or \(Q\)
factor is introduced.

At each of the four boundary B vertices with one
unknown chord, the other B chord now has a **known
nonzero exact score**, from its supplied adjoining
A chord minus \(D\). It therefore has divisor-many
actual lifts; each pins its own true B length \(h\).
The unknown boundary mate uses that very same true
length. Its only free coordinate is its actual
ordinary center \(s=2v+h\). Its \(v\) lies in the
fixed actual \(p\)-row of \(z_B\), so any one center
has a range of at most \(O(M^\eta n/P)\) *actual*
choices, even if one chooses not to use its mate in
the pool. The four signed coefficient weights
\(a_i=\pm h_i\) and the corresponding boundary
positions are now known. Retain only (2), which was
guaranteed in at least one choice of holes.

## 2. An exact linear and quadratic completion

The exact square score of a chord of length \(h\)
and center \(s\) is \(h s\); its cubic score is
\((h^3+3h s^2)/4\).
After subtracting all known B-chord contributions
and the fixed \(h_i^3/4\) terms, the **four**
unknown centers obey
\[
                     \sum_{i=1}^4 a_i s_i=C,\qquad
                     \sum_{i=1}^4 a_i s_i^2=D_2
 \tag{3}
\]
for known rational constants of polynomial height.
In occupied cases the right sides are integers.
Choose one index, say 4, with
\(B_0=a_1+a_2+a_3\ne0\). Such an index always exists:
if all sums excluding one were zero, the four
nonzero weights would all equal \(A_{\rm tot}\),
which is impossible. For any given actual
\(s_4=u\), the remaining three centers obey moments
\(C_0=C-a_4u,\ D_0=D_2-a_4u^2\).
The exact norm identity is
\[
 \sum_{1\le i<j\le3} a_i a_j(s_i-s_j)^2
        =B_0 D_0-C_0^2
        =B_0D_2-C^2+2C a_4u-a_4 A_{\rm tot}u^2 .
 \tag{4}
\]
As a binary quadratic in \(s_1-s_3,s_2-s_3\)
its matrix determinant is \(a_1a_2a_3 B_0\ne0\).
For nonzero right side, the uniform binary norm
gives \(O(M^\eta)\) true lifts of the two differences,
whether definite, indefinite, or split. The linear
equation with \(B_0\ne0\) then pins \(s_3\).
Summing the range of actual \(u\) costs
\(O(M^\eta n/P)\).

There are at most two \(u\)'s giving zero on the
right of (4), since \(-a_4 A_{\rm tot}\ne0\).
For each the homogeneous binary quadratic is either
anisotropic or its zero locus is the union of two
rational lines (over \(\mathbb Q\)); the recovered
\(s_3\) is an affine linear function of the two
differences. On each possible line, some actual
center coordinate is nonconstant, so the actual
\(p\)-row cap on that center gives \(O(M^\eta n/P)\)
lifts for the zero-norm branch also. Thus a zero
norm is not treated as a divisor equation with
right side zero.

The four missing actual B-chords now fix both exact
cubic scores of each missing A-turn by adding the
known \(D\). Their opposite true binary differences
are nonzero and have divisor-many lifts. All endpoint
details, the two omitted A lengths, and remaining
original labels are recovered. This proves (1):
there are at most \(J_q^{k-2}\) ordered choices of
the supplied turn records, at most three choices of
holes, and the entire reconstruction above is
\(O(M^\eta n/P)\) after the supplied turns.

This use of the B-column square balance is genuine.
With only the common cubic balance, (3) would be
one quadratic in four independent actual centers.
The proof also uses nonadjacent holes; an adjacent
pair would introduce an entirely unanchored middle
B length. The improvement factor over the earlier
one-sided upper for a fixed \(q\) is \(P J_q/n\).
Neither this improvement nor a large ordinary
energy lower alone meets the generic small-excess
cycle comparison.

## 3. A sharper completion by choosing one actual A length

There is a strict replacement for the \(n/P\) factor in (1):
\[
 O_{k,\eta}\left(M^\eta (1+M/(P Q^2))
                                      \sum_q J_q^{k-2}\right).     \tag{5}
\]
This proof does not require the special sum \(A_{\rm tot}\ne0\)
in (2); any two nonadjacent omitted \(A\) positions suffice
when \(k\ge6\). Their four boundary \(B\) lengths are pinned
from the supplied turns exactly as in §1. At least one whole
\(B\) turn between two supplied \(A\) turns is available to
recover the exact \(D\), the genuine \(z\)-pair, and the actual
labels. Throughout this subsection \(f(X)=X^3\).

Choose the genuine signed length \(\ell\) of one of the two
omitted \(A\) turns, without choosing any new actual center.
The common true \(p,i,z_A\) in its length graph fixes
\(\ell\equiv i-z_A\bmod p\), and the original contacts fix
\(\ell\equiv0\bmod q^2\). In its physical height interval
there are only \(O(1+M/(P Q^2))\) candidates, with no free
\(p\)- or \(q\)-band factor. At either of its two missing
edges the actual \(B\) length \(h\) has already been recovered.
Writing \(t,s\) for the actual \(A,B\) centers, the coupled
score equation is
\[
                    3\ell t^2-3h s^2=4D-\ell^3+h^3 .     \tag{6}
\]
The right side is nonzero. The true \(D=z_B^3-z_A^3\)
has \(q\)-adic valuation \(2\) or \(3\), by the original
unit derivative at the nonzero true \(q^2\)-stride and
\(q^4\gg M\). The two displayed length cubes are divisible
by \(q^6\). Also \(\ell,h\ne0\). The uniform nonzero binary
norm bound therefore gives divisor-many \((t,s)\)
for **each** of these two edges, including the possible
indefinite and split cases. This pins one whole hole.

Now subtract its true contributions from the known
\(B\)-column square and cubic moments. Only the two
\(B\) centers at the other hole remain, with actual
signed coefficients \(a=h_{\rm left}\), \(b=-h_{\rm right}\).
Their equations are \(a s_1+b s_2=C'\) and
\(a s_1^2+b s_2^2=D'\), in the notation of (3).
The two boundary \(B\) lengths are distinct underlying
signed lengths, so \(a+b\ne0\). Since \(ab\ne0\),
eliminating one center is a genuine quadratic, and gives
at most two candidates, even if its discriminant is zero.
The two remaining \(A\) scores follow by adding the known
\(D\); their nonzero actual binary differences recover the
chords up to divisor multiplicity. This gives (5), a
gain \(n^{2\beta}\) in the critical height range.

More generally one may omit \(s\) nonadjacent true \(A\)
turns for any fixed \(2\le s\le\lfloor(k-1)/2\rfloor\).
There are two consecutive supplied positions to recover
\(D\), and each boundary \(B\) turn has precisely one
unknown chord. Supply just the true lengths of \(s-1\)
of the holes, using the same progression at each.
Equation (6) recovers both edges of each such hole, and
the two remaining \(B\) centers are determined as above.
For \(J_q\) as in (1) the resulting upper is
\[
 O_{k,\eta}\left(
    M^\eta (1+M/(P Q^2))^{s-1}\sum_q J_q^{k-s}
            \right).                                    \tag{7}
\]
This extension needs only the common cubic and the
\(B\)-column square balance; it does not use the \(A\)
square balance to predict the first omitted length.
The choice of lengths is genuine, not a claim that a
bounded list of them follows from the supplied turns.
