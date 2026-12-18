# High-index columns in true balanced four-root frames

18 December 2026 UTC. **Two strictly paid balanced-factor sectors.** Neither the large matrix content nor the auxiliary determinant divisibility is forced by an arbitrary strict [cross-coprime word](polylog-friable-energy-cross-coprime-reduction.md).

Freeze \(y\le C(\log H)^{3/2}\), with fixed \(C\). Let \(n_1+n_2=n_3+n_4\) be an actual word on positive \(y\)-smooth integers in \([H/2,H]\). First take its four roots to be pairwise coprime. Use genuine balanced factors
\[
 n_i=a_i b_i,\qquad \sqrt H\le a_i\le y\sqrt H,\qquad
 \frac{\sqrt H}{2y}\le b_i\le\sqrt H,
\]
for instance by a specified greedy prime-factor prefix; the bounds also count all true splits in these ranges. Put
\[
 A=\begin{pmatrix}a_1&a_2\\a_3&a_4\end{pmatrix},\qquad
 B=\begin{pmatrix}b_1&b_3\\b_2&b_4\end{pmatrix},\qquad
 AB=\begin{pmatrix}s&X\\Y&s\end{pmatrix}.
\]
Thus \(s\) is the literal sum and \(X,Y\) are sums of recombined genuine short and long factors. The letter \(B\) here denotes a matrix, not a prime palette.

In the two cases below the count of words, even with their factorizations, is
\[
                         \ll H^{1+o(1)}G^{-1/3}.                  \tag{1}
\]
In particular \(G\ge H^{3/4+\epsilon}\) for fixed \(\epsilon>0\) gives a fixed saving over \(H^{3/4}\) in that case.

## 1. Large actual content of the recombined matrix

Require \(g=\gcd(s,X,Y)\ge G\). Since \(AB\equiv0\bmod g\), the adjugate identity gives \(\det(A)B\equiv0\bmod g\). A prime dividing \(s\) cannot divide any of the four original roots: it would also have to divide the other root of that same integer sum, contrary to pairwise coprimality. Hence all eight genuine factors are units modulo \(g\), and \(g\mid\det A\). Also \(\det A\ne0\): if \(a_1a_4=a_2a_3\), pairwise coprimality would force \(a_1=1\), outside the balanced range.

More precisely, for every divisor \(d\mid s\), compute using the diagonal sums modulo \(d\):
\[
         X\equiv (b_3/a_4)\det A,\qquad
         Y\equiv -(b_1/a_2)\det A\pmod d .
\]
All quotients are of units. Thus \(g=\gcd(s,\det A)\); the symmetric adjugate or the same two diagonal equations also give \(g=\gcd(s,\det B)\). These are exact divisibilities of the actual recombinations.

Fix \(A\). The possible \(g\)'s form a subpower divisor menu of \(\det A\), whose absolute size is \(O(y^2H)\). The true first column \((b_1,b_2)\) lies in the homogeneous lattice
\[
                         a_1 b_1+a_2 b_2\equiv0\pmod g
\]
of index \(g\). Its smooth positive pairs are primitive. The [primitive smooth lattice cap](polylog-friable-energy-balanced-plane-height.md#2-a-uniform-true-cap-through-the-origin-even-at-bn) with \(N\asymp\sqrt H\) bounds this column by \(H^{1/3+o(1)}g^{-1/3}\). In the large-index range in (1) one can see the cap directly: give each genuine \(b\) a smooth divisor of size between \(cN/\sqrt g\) and \(ycN/\sqrt g\), where the fixed \(c\) is large. Such factors exist since the \(b_i\) are at least \(\sqrt H/(2y)\) and \(g\) is of polynomial height. The factors are units and preserve the index. For any fixed two marks the reduced positivity box has every pairwise determinant of absolute value less than \(g\); all are integers divisible by \(g\), so the genuine primitive reduced pairs are identical. The mark menus cost \(H^{o(1)}(N/\sqrt g)^{2/3}\). We use \(g\le s\le2H\), and can enlarge \(N\) by a fixed constant in this argument. This is a homogeneous two-coordinate lattice cap, not the single-side bound in a translated progression when its step exceeds its width.

The chosen column determines the **true integer** \(s\). The other true column satisfies \(a_3b_3+a_4b_4=s\). Since \(a_3,a_4\) are coprime, two distinct such solutions differ in the first coordinate by a nonzero multiple of \(a_4\ge\sqrt H\); its whole allowed range is at most \(\sqrt H\). Thus there are \(O(1)\) completions. The genuine \(A\)-menu is \(H^{2/3+o(1)}\) by frozen Rankin, giving (1). This is not a full opposite-fibre rank-two assertion: the high-index lattice is used on one pair of actual coordinates, and the remaining pair is paid by the original linear equality.

In particular this is not a big shared-divisor assumption on the adjacent gaps. In the notation \(n=(x,y',x',y)\), \(k=x-x'\), \(h=x-y\), one has \(s=2x-h-k\). If an odd prime divides \(g\), it cannot divide both \(h\) and \(k\), since \(x\) is a unit there.

## 2. A large rough modulus on one actual matching

Keep the actual nonzero \(k=n_1-n_3=n_4-n_2\). Suppose there is a \(y\)-rough integer \(q\ge G\) such that
\[
                       q\mid k,\qquad q\mid\det A.                \tag{2}
\]
Here \(y\)-rough means that every prime divisor of \(q\) exceeds \(y\); **\(q\) need not be prime or squarefree**. Its true bound \(q\le |k|\le H\) suffices. The two divisibilities in (2) are an additional joint condition, not a deduction of the second from the first.

All true factors are units at this complete \(q\). The determinant condition gives one unit \(\lambda\) with
\(a_3\equiv\lambda a_1,\ a_4\equiv\lambda a_2\bmod q\). The actual matching then gives
\[
                  b_3\equiv\lambda^{-1}b_1,\qquad
                  b_4\equiv\lambda^{-1}b_2 \pmod q .
\]
For fixed \(A\) there are only divisor-many genuine \(q\) to test as before. The real pair \((b_1,b_3)\) lies in an index-\(q\) lattice through zero, and the same primitive cap gives \(H^{1/3+o(1)}q^{-1/3}\). Choosing it fixes the **actual** nonzero \(k\); the second smooth pair then lies on the exact integer line \(a_4b_4-a_2b_2=k\). Coprimality and the balanced range again give \(O(1)\) completions. This proves (1) without \(q\mid s\).

For \(h=n_1-n_4=n_3-n_2\ne0\), exchange the second-side slots \(n_3,n_4\) before making this same argument; its actual corresponding determinant is \(a_1a_3-a_2a_4\). Any collection of rough moduli can therefore be combined into its lcm **on a single actual matching**, if that lcm divides that gap and the one corresponding true determinant. There is no further modulus menu.

The two different matchings behave differently. If \(q_k\mid k,\ q_h\mid h\) are coprime, and each divides its own corresponding determinant, then under the original ordering one gets
\[
 b_3\equiv\lambda_k^{-1} b_1\bmod q_k,\qquad
 b_4\equiv\lambda_h^{-1} b_1\bmod q_h .
\]
They do not give one planar pair at index \(q_kq_h\). For example, retaining the exact original equation yields the additional congruence \(a_4b_4-a_1b_1+a_3b_3\equiv0\bmod a_2\) on this **three**-coordinate projection; the planar primitive spacing argument does not apply to it. Thus a large product of moduli attached to different matchings is not established as paid here.

## 3. Scope of the factor selection

The sectors in (1) are about actual balanced frames. A different assignment of true factors may change the matrix content or the determinant divisibility. To make \(\det A\) vanish modulo a divisor of \(s\) amounts to finding a true balanced partial product for which \(a_1a_4/(a_2a_3)\equiv1\). Full and empty choices meet the congruence but are not balanced. No claim is made that intermediate balanced divisors achieve it, or that a large prime of one of the gaps enforces (2).

If all genuine pair gcds are merely \(H^{o(1)}\), the bound in these sectors is unchanged up to a subpower factor. Indeed a zero determinant would force \(a_1\mid a_2a_3\), contradicted by the subpower pair gcds. In the content case set \(d_B=\gcd(b_1,b_2,b_3,b_4)\). The same adjugate identity makes \(q=g/\gcd(g,d_B)\) a divisor of \(\det A\), with \(q\ge g/H^{o(1)}\). The first-column lattice has index at least \(q/H^{o(1)}\) after the possible coefficient gcd, and the primitive lattice bound explicitly allows a subpower genuine pair gcd (divide it out with the corresponding preimage index and real heights). For the rough case the original rough \(q\) is still a unit modulus, with the same allowance on the pair. The final line remains subpower because its primitive step is at least \(\sqrt H/H^{o(1)}\). This extension does not manufacture either tested condition in a general low-gcd word.
