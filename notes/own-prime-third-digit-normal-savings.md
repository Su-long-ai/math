# The real own-prime gain in third-digit lattice normals

If the four actual lanes have pitch \(pr^3\), the
[third-digit lattice argument](same-native-third-digit-lattice-completion.md)
can keep the own prime as well as the native square
prime. On the regular own-axis branch this gives a
genuine \(P\)-gain in the small-normal source bound,
without summing lane choices. It does not prove the
general large-normal estimate.

Keep the actual source
\(D=f(x)-f(u)\ne0\),
\(f(y)+f(d)-f(c)-f(v)=D\), with original
\(p\mid x-u,y-v,c-d\) and
\(r^2\mid y-x,c-u,v-d\), all real nonzero contacts.
The native prime has true exact depth two and the
usable distinct ordinary native derivative rows; the
ordinary native-unit root pruning is already available.
Work with \(p\asymp P,r\asymp Q\), \(p\ne r\),
\(f(X)=X^3+kX\), \(M\asymp n^2\) and original light
cap \(\mu\ll M^\eta n/Q\).
Use the same nonzero-sign injective root piece.

## 1. The genuine mixed lattice index

When the real four lane pitches are \(m=pr^3\),
dividing the exact Taylor expansion by \(m\) gives the
first congruence modulo **\(pr^3\)**, not just modulo
\(r^3\), since every higher Taylor term contains \(m\).
Write its signed derivative coefficients in the order
\((y,c,v,d)\) as \(c_y,c_c,c_v,c_d\).
Suppose at least one of these is a unit at the actual
\(p\). Then the mixed congruence lattice has index
\(p r^3\). The rank-three restriction to a primitive
hyperplane with real integer normal \(b\) has covolume
\[
                        \det\Gamma=\|b\|p^j r^h,
                \qquad j\in\{0,1\},\quad 0\le h\le3.
\]
With digit box size \(K=1+M/(pr^3)=o(r)\), the part
needing the exact scalar completion has
\(\det\Gamma\ll K^2=o(r^2)\). As in the earlier proof,
\(h\le1\), \(b_v+b_d=0\) literally, and in fact \(h=1\)
because the native terminal signed derivative-sum has
exact depth two at \(r\). Hence
\[
                       \|b\|\ll K^2/(r p^j).              \tag{1}
\]
The complete fixed-lane proof still applies; it now
uses (1) instead of its weaker \(r^3\)-only conclusion.

If \(j=0\), the exact derivative vector is proportional
to the primitive \(b\) by a unit mod the true \(p\).
The two actual ordinary own matches of the retained
roots give
\[
              b_y\equiv-b_v,\qquad b_c\equiv b_v\pmod p .
                                                              \tag{2}
\]
These congruences were not inferred at \(j=1\).
If all four ordinary derivatives vanish mod \(p\),
mere \(j=0\) also does not imply (2).

## 2. Both a smaller normal menu and a longer real intercept pitch

At fixed real \((r,x,u)\), all low-covolume normals have
the same literal rational owner ratio, by the
\(r^2\) cross-determinant in the earlier theorem.
Write \((b_y,b_c)=d(a,b_*)\) with \((a,b_*)\) primitive.
In the regular \(j=0\) branch \(p\nmid d\), since
otherwise (2) would make all four actual coefficients
of the primitive normal divisible by \(p\).
Thus \(p\mid a+b_*\). The integer \(a+b_*\) is
not zero: equality would give
\(f'(x)\equiv f'(u)\pmod{r^2}\) by the native slope,
contradicting their originally distinct native
derivatives. Therefore the primitive owner height
is at least \(p/2\). In particular there is no
such branch when the normal itself has height
\(o(p)\).

For \(\|b\|_\infty\le B_0\) the normal count at each
actual \((r,p,x,u)\) is now
\(O((1+B_0/P)^2)\), and is zero if \(B_0<p/2\).
The factor \(d\) costs \(O(1+B_0/P)\) by the owner
height, and \(b_v\) must belong to one true residue
mod \(p\) for each \(d\) by (2). No number of actual
lane tuples was used in this count.

Write the same real normal plane in the actual
integers as \(b_y y+b_c c+b_v(v-d)=B\).
The native argument already gives
\(B-b_yx-b_cu\equiv0\pmod{r^4}\).
By (2) and the real three own matches, both \(B\)
and \(b_yx+b_cu\) are zero mod \(p\).
Thus their literal difference is divisible by
\(pr^4\); its true height is \(O(B_0M)\).
There are only \(O(1+B_0M/(P Q^4))\) possible
intercepts, across all such actual lane choices.
For each, the prior nonzero scalar polynomial
and terminal divisor proof completes at total
\(M^\eta\mu\) by using the true \(r^2\)-rows.
The own prime attaches from the actual nonzero
\(x-u\) at divisor cost. The regular \(j=0\)
source upper is consequently
\[
    O\left(M^\eta n^3(1+B_0/P)^2
                           (1+B_0 M/(P Q^4))\right),      \tag{3}
\]
with the no-branch alternative below actual \(p/2\).
For \(B_0\gg P\) this is the earlier small-normal
bound at effective height \(B_0/P\).

In the \(j=1\) case we instead use the original
\(r^4\)-intercept argument, but (1) already shrinks
the maximal normal height by \(P\). Thus throughout
the full regular low-covolume part the two branches
both have the valid upper
\[
    O\left(M^\eta n^3(1+B_{\rm eff})^2
                             (1+B_{\rm eff} M/Q^4)\right),
              \qquad B_{\rm eff}\asymp K^2/(P Q).
\]
When \(pr^3\ll M\), this is
\(B_{\rm eff}\asymp M^2/(P^3Q^7)\).
One must not take the effective-height saving on
a branch where all four true derivative coefficients
vanish mod \(p\): that branch retains only the
smaller physical \(K\) from the actual \(pr^3\) pitch.
For the critical arbitrarily small \(a,\beta\)
and excess, the remaining height, even \(B_{\rm eff}\)
on the regular branch, is still too large to
reach the global threshold. No concentration on
the bottom of this height range is asserted.
