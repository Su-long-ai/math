# Literal squareclasses, bounded affine norm rows, and the native elliptic orbit

2026-12-15 UTC. **Unconditional squareclass-sector upper bounds.**
The original \(T^{3/4-\delta}\) global energy remains open.

Freeze the actual smooth root cutoff and let \(A\subseteq[T/2,T]\)
be any true root stock of size \(N\), with actual bounded positive
weights if needed. Write proper words as \(a+b=c+d=S\),
\(h=a-c=d-b\ne0,\ k=a-d=c-b\ne0\).
For integer \(m\ne0\), \(\operatorname{sf}(|m|)\) denotes the
positive squarefree kernel. Counts below with polynomial-height
integers have uniform \(T^{o(1)}\) loss.

## 1. Two fixed affine readings and polynomial tags

Let \(L_1,L_2\) be fixed polynomial-height integer affine forms
on the actual equality hyperplane, both nonconstant and not
proportional there. For **each** prescribed squarefree \(j\),
\[
 \#\{a+b=c+d:\ L_1L_2\ne0,\ 
                  \operatorname{sf}(|L_1L_2|)=j\}
                   \ll N^2 T^{o(1)}.                             \tag{1}
\]
Use signed coordinates \(a,b,-c,-d\). There is a coordinate
difference direction on which both slopes \(m,n\) are nonzero:
otherwise the second form is constant across each pair where the
first coefficients differ, and this complete multipartite graph
is connected. Freeze the other two physical roots. Then
\(C=nL_1-mL_2\) is fixed and the literal equation becomes
\[
       (nL_1+mL_2)^2-4mn(\pm j)z^2=C^2.
\]
For \(C\ne0\) and square coefficient this is integer
factorization. For nonsquare coefficient write its squarefree
part in a quadratic field. The algebraic integer represented by
the left side has nonzero norm \(C^2\). There are divisor-many
ideals of that norm (at most two prime ideals over each rational
prime). In a real field the unit modulus above one is uniformly
at least the golden ratio, by its integral trace and norm;
polynomial height on both embeddings leaves \(O(\log T)\)
possible associates per principal ideal. In an imaginary field
the number of units is at most six. Thus there are \(T^{o(1)}\)
possibilities on each nondegenerate early pair, uniformly in j
and the varying quadratic field. On the \(C=0\) line there are
\(O(N)\) early pairs because the forms are not proportional;
there are at most \(N\) choices of a remaining actual root.
If C is a nonzero constant this line is absent.

This pays \(S|h|,\ |hk|,\ (a+d)(b+c)\), and other comparable
mixed tags on any menu of \(K\) squareclasses at cost
\(K T^{2/3+o(1)}\). In particular \(K<T^{1/12-\epsilon}\)
is safely below target. The tags need not have small magnitude.
On the low-gcd primitive stock the part of a displayed tag's
kernel supported on the four root products is subpower:
any such prime dividing a physical sum or gap divides both
roots in one of the two corresponding true pairs. A retained
\(T^\beta\) energy inventory therefore needs at least
\(T^{\beta-2/3-o(1)}\) distinct *external* classes of \(S|h|\),
or of \(|hk|\), after the harmless subpower known factor choices.

A fixed-degree univariate polynomial tag after freezing two
physical roots is also paid if it has an odd-multiplicity
irreducible quadratic with nonzero discriminant, or two
nonproportional odd-multiplicity linear atoms. Indeed the
squarefree part of each odd atom divides the specified \(j\),
the content, and the product of nonzero pairwise resultants:
outside that product, only one atom vanishes at any prime.
Enumerate the divisor-many classes of those atoms, then complete
the square in the quadratic or use the two-form norm. This
extension requires a polynomial-height factorization and a
separately paid degeneracy locus where the pattern breaks
(for example a nonzero fixed-degree relation in the two early
roots, with at most \(O(N)\) pairs). A single odd linear atom
on its own does not give this conclusion.

## 2. A different application to actual balanced factor splits

Write the four physical roots \(x_i=u_i v_i\), with all
\(u_i\asymp D=T^\vartheta\) and \(v_i\asymp W=T/D\).
Assume low raw pair overlaps and set
\(d=u_1u_4-u_2u_3,\ w=v_1v_4-v_2v_3\), both nonzero.
For **each** prescribed \(j=\operatorname{sf}(|dw|)\)
the genuine balanced words cost
\[
                 T^{o(1)}D^{4/3}W^{2/3}
                    =T^{2/3+2\vartheta/3+o(1)}.                  \tag{2}
\]
Fix the four u's and \(v_1,v_2\). With
\(K=u_3v_1+u_4v_2\asymp DW\) and \(B=d_1v_1\),
write \(|d|=d_0d_1^2,\ g=(d_0,j),\,r=d_0/g,\,s=j/g\),
and \(w=\pm rs z^2\). The same literal linear equation
implies \(u_4^2 w\equiv d v_1^2\bmod K\), hence
\[
             s(u_4z)^2\equiv \pm g B^2\pmod{K/(K,r)}.
\]
At primes not dividing \(s\), unit square-root classes
or the zero case give a bounded number of progressions
with prime-power loss at most the valuations in \(2B\),
before pulling back by \(u_4\). At \(p\mid s\), odd
versus even valuations force \(2v_p(B)\ge\ell\) at a
solvable component \(p^\ell\), and then
\(v_p(u_4z)\ge\lfloor\ell/2\rfloor\ge\ell-v_p(B)\).
In particular there is **no extra factor \(s\)**.
Since \(z\ll W/\sqrt{rs}\), the progression count is
\(T^{o(1)}\) times
\[
  1+\frac{(K,r)d_1}{D\sqrt{rs}}(K,2v_1)(K,u_4)
        \ll T^{o(1)}.
\]
Here the rational prefactor is at most \(1/\sqrt{gs}\);
the displayed raw gcds divide products of \((v_1,v_2)\),
\((v_1,u_4)\), and \((u_3,u_4)\), all controlled by true
physical overlaps. Each z fixes w and hence both remaining
cofactors by the two invertible linear equations; their
determinant is \(K\) up to sign. Sum the genuine smooth early
choices to get (2). A menu costs its cardinality, not an
additional maximum-height factor. No density of this
squareclass sector in the full energy is implied.

## 3. Exactly where the obvious algebraic supplier stops

Let \(A_*=ad,\ B_*=bc,\ P=abcd\).
For a genuine crossed factorization above let
\(Q=u_1u_4v_2v_3\mid P\). The exact read is
\[
               dw=A_*+B_*-Q-P/Q.                               \tag{3}
\]
The obvious \(Q=ab,cd\) makes the right side \(h^2\).
On a balanced low-overlap split these anchors cannot
be forced: \(Q=ab\), for example, gives
\(u_4v_3=u_2v_1\), hence \(a/c=u_1u_4/(u_2u_3)\)
and \((a,c)\gg T/D^2\).
An unbalanced anchor split exists but the early chart
in (2) no longer has the required comparability.

The genuinely new *rational* retune
\[
     Q_*=ad\,((b+c)/(a+d))^2,\qquad
     A_*+B_*-Q_*-P/Q_*=
              [\,2khS/((a+d)(b+c))\,]^2
\]
is automatic (expand with \(a+d, b+c\) and their common
difference \(k\)). But writing the reduced cross sums
\(u_0,v_0\), this \(Q_*\) is an integer divisor of P
iff \(u_0^2\mid ad,\ v_0^2\mid bc\), equivalently
\(u_0\mid(a,d),\,v_0\mid(b,c)\), by the valuations of
coprime reduced summands. Thus it does not give a broad
genuine mark on the primitive low-overlap stock.

More generally (3) is the elliptic curve
\(Y^2=X(X+A_*)(X+B_*)\) with \(X=-Q\). The obvious
point is \(P_0=(-ab,ab h)\); the preceding new rational
point comes from doubling and two-torsion translation.
For the whole subgroup \(\langle P_0,E[2]\rangle\),
the 2-descent homomorphism given by the squareclass of X
gives only the positive Q-classes \(A_*,B_*,ab,cd\).
At X=0 the special value is \(P\), and the two other
torsion classes are \(-A_*,-B_*\); the sign and parity of
the multiple force the displayed four classes.
Hence if P is squarefree, no other genuine divisor Q
arises. If the largest square divisor of P is subpower,
any other genuine Q in this orbit is \(Q_0u^2\) with an
anchor \(Q_0\) and a subpower-height rational \(u\ne\pm1\).
For the even orbit the Kummer coordinate \(X+A_*\) or
\(X+B_*\) fixes the class of \(1-u^2\) to that of
\(\pm Sh\); for the odd orbits it requires \(h[h+b(1-u^2)]\) or
\(h[h+c(1-u^2)]\) to be a rational square. Clearing the fixed squared
denominator and using (1) pays the entire non-anchor
genuine divisor sector of that subgroup at
\(N^2T^{o(1)}\). No assumption about the full elliptic
rank is made. More true same-S partners alone cannot give
a varying bounded-degree rational formula on this fixed
nonsingular curve valid identically: a nonconstant map
from the projective line would contradict Riemann--Hurwitz.

Finally the signed tag is an actual nonnegative energy
at each common character:
\(\sum_{a+b=c+d}\chi(a+d)\chi(b+c)
 =\sum_k|\sum_{a-d=k}\chi(a+d)|^2\)
for real \(\chi\) and consistent factor weights.
A shifted reading \(a+d+t k\) has multiplicative root
endpoints \(t=\pm1\); away from those endpoints a signed
dispersion estimate does not by itself control their
positive value. The missing input is either a true small
squareclass menu, a new independent arithmetic supplier,
or a signed transfer that retains original energy.
