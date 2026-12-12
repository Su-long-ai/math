# Natural raw ranks do not preserve cubic ordinary-sum divisor fibres

**A fixed nonzero integer lag can have linear mass even after equality of the two natural rank sums.** This is not a counterexample to the scalar eighth-moment theorem, and does not rule out a bound for the weighted combination of all such fibres. It only obstructs replacing ordinary raw \(x+y\) in the [Hughes–Wooley foliation](https://doi.org/10.1093/imrn/rnab113), §4, by consecutive ranks in \(A\) in order to shrink its number of labels to \(O(n)\) while trying to keep the same pointwise nonzero-lag divisor bound.

For a finite \(A\subset\mathbb Z_{>0}\), let \(r_A(x)\) be its rank in increasing order. Fix any integral cubic \(f(x)=a x^3+b x^2+c x+d\), \(a\ne0\). Take
\[
 C=1+3|a|,\qquad D=\operatorname{sgn}(a)b ,
\]
and choose a positive integer constant \(L\) such that the nonzero polynomial in \(L\) below does not vanish. For each actual integer parameter \(u\), take
\[
 X=u+C^2 L,\quad X'=u-C^2 L,\qquad
 Y=Cu+D-L,\quad Y'=Cu+D+L .
\]
The exact cubic lag
\[
 f(X)+f(Y)-f(X')-f(Y')
 =2L\bigl[a(C^6-1)L^2+c(C^2-1)-3aD^2-2bD\bigr]=:\ell_f\ne0       \tag{1}
\]
does not depend on \(u\). In fact use
\(f(v+w)-f(v-w)=2w(3av^2+2bv+c+aw^2)\).
The \(u^2\) terms cancel between the two bands. Their \(u\) coefficient is
\(4CL[b(C-1)-3aD]=0\), by the definitions of \(C,D\). The nonzero coefficient \(2a(C^6-1)\) of \(L^3\) ensures the choice of \(L\).

Now choose \(k\) distinct, large positive integers \(u\) in \([T,1.1T]\) separated by more than \(2C^2L\), and form \(A\) from all the resulting four-root boards. For instance take \(T=100k^2\) and steps \(k+2C^2L+1\) when \(k\) is large. The lower band \(X',X\) and upper band \(Y,Y'\) are disjoint, all roots are different, \(n=4k\) and \(M=\max A\asymp_f n^2\); the raw roots genuinely lie in a high shell \([c_f M,M]\). The two roots of each board within either band are consecutive in sorted order, and in opposite directions. Thus
\[
       r_A(X)+r_A(Y)=r_A(X')+r_A(Y').
\]
Equations (1) and this rank equality describe at least \(n/4\) true four-tuples at the fixed nonzero integer lag \(\ell_f\), already above any subpower bound in \(M\). In contrast
\(X+Y-X'-Y'=2(C^2-1)L\ne0\), so there is no conflict with the genuine ordinary-sum divisor identity. One elementary pure-cube instance is
\[
 (u+5)^3+(2u+1)^3-(u-3)^3-(2u+3)^3=126,
\]
which has the same two-band rank property.

This uses one **consecutive-rank** label. It does not rule out choosing another artificial labelling or proving a sharper weighted rank-fibre aggregate; a pointwise \(\ell\ne0\) divisor bound for this particular label is what fails.
