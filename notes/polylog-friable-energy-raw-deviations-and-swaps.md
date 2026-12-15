# Raw-deviation and product-preserving swap receivers

2026-12-15 UTC · **Proved counts for specified structural sectors, not the main bound.**

All marks and cofactors below are positive genuine \(y\)-smooth integers
of polynomial height, with \(y=(\log X)^{3/2}\). Use the same [true AP
occupancy cap](polylog-friable-energy-bourgain-fixed-power.md#1-two-elementary-inputs).
We cover true marked words
\[
 q_1u_1+q_2u_2=q_3u_3+q_4u_4,\qquad q_i\asymp D,\quad u_i\asymp H,
 \qquad DH=X^{1+o(1)} .
\]
Prime-factor prefix marks can have polylogarithmic width: split into
dyadics and include the harmless subpower factors throughout.
We use the near-extremal primitive inventory to ignore a whole
coordinate quartet with the same polynomial-size multiplier.

## 1. A fixed joint deviation costs only \(X^{2/3+o(1)}\)

Fix both true deviations
\[
 s=q_1+q_2-q_3-q_4,\qquad t=u_1+u_2-u_3-u_4.
\]
After swapping the roles of \(q,u\) (and of \(s,t\)) if needed,
assume \(D\le H\). Let \(a=q_1-q_2-s\), \(a'=q_3-q_4\),
\(g=(a,a')\), \(R=\max(|a|,|a'|)/g\) for nonzero differences.
Fix \(q_1,q_2\); for each dyadic \(R\) and divisor \(g\mid a\)
the fourth mark is determined by the third and the total.
The third lies in an AP of step \(g/(2,g)\) and of \(O(R)\) indices
near the known midpoint, with \(X^{o(1)}R^{1/3}\) possibilities.
All mark quadruples on this dyad therefore cost
\(X^{o(1)}D^{2/3}R^{1/3}\).

Next eliminate \(u_4\):
\[
 (q_1-q_4)u_1+(q_2-q_4)u_2-a'u_3=-q_4t,\qquad
 2(q_2-q_4)=a'-a .
\]
Given \(u_1\), the larger primitive coefficient of the
two-variable row has magnitude comparable to \(R\). One remaining
\(u\) thus lies in an AP of \(O(1+H/R)\) indices, the other
is determined, and so is \(u_4\). This is at most
\(X^{o(1)}H^{1/3}(1+H/R)^{1/3}\).
Since \(R\ll D\le H\) (absorbing width constants), the \(R^{1/3}\)
and \(R^{-1/3}\) cancel. Sum the dyads.

If \(a=0\) or \(a'=0\), at most two mark choices are free.
Unless all four \(q_i\) coincide, the remaining linear cofactor
equation has a nonzero coefficient and there are at most two free
cofactors. All-equal \(q_i\) are excluded in the primitive sector
when \(D\) has fixed power size. This gives the same bound for all
included cases, including \((s,t)=(0,0)\).

A simpler divisor proof also allows a later menu selection.
Fix \(q_1,q_2,u_1,u_3\), and use the exact identity
\[
 (q_3-q_1+s)(u_3-u_4)
   =(q_1-q_2)(u_1-u_3)+s u_3+q_2t.
\]
For literal \(s,t\) from a menu based on those four known readings,
a nonzero right side pays the factor \(q_3-q_1+s\) by divisors,
then recovers \(u_4,q_4,u_2\). The zero case has \(q_4=q_2\) or
\(u_3=u_4\), both already pruned by large true shared gcd in this
fixed-power primitive stock. This proof needs no relative order
between \(D,H\), and permits the menu to depend on the four named
readings (not the two remaining target variables).

Still assuming \(s=0\), one can supply an early polynomial
\(t=T(q_3)\) instead, of bounded degree and polynomial rational
height, fixed from \(q_1,q_2,u_1\) before seeing either \(q_3\)
or \(u_3\). Subtract \(T(q_1)\) and divide the polynomial difference:
\[
 (q_3-q_1)\left(u_3-u_4-q_2\frac{T(q_3)-T(q_1)}{q_3-q_1}\right)
 =(q_1-q_2)(u_1-u_3)+q_2T(q_1).
\]
Clearing the bounded-height coefficient denominators makes the
nonzero right side an integer, so do the same divisor count.
At zero it determines \(u_3\), since \(q_1=q_2\) was pruned.
If \(T\) is constant, then \(u_3=u_4\) and this same shared
cofactor prunes the word. Otherwise \(u_4\) is now a fixed
polynomial in \(q_3\) of degree at most \(\deg T-1\), and
\(u_2=T(q_3)+u_3+u_4-u_1\) is nonconstant of degree
\(\deg T\). Fix its genuine value to obtain only boundedly
many \(q_3\). The total remains \(X^{2/3+o(1)}\) per early
polynomial choice. No such polynomial is known to be supplied.

The same receiver can allow an early, irreducible, nonvertical
bounded-degree curve \(F(q_3,t)=0\) of polynomial coefficient height
instead. Set \(C=(q_1-q_2)(u_1-u_3)\). Modulo \(q_3-q_1\),
the true product identity gives \(q_2t\equiv-C\); hence
\(q_3-q_1\) divides \(q_2^{\deg F}F(q_1,-C/q_2)\) after clearing
the polynomial coefficients. If this integer is nonzero, count
divisors then at most \(\deg F\) values of \(t\) per \(q_3\).
If zero, \(F(q_1,Y)\) is a nonzero polynomial (otherwise there
would be a vertical line component), so there are boundedly
many \(u_3\). Fix \(u_4\) and intersect \(F\) with the actual
affine line \(q_2t=(q_3-q_1)(u_3-u_4)-C\).
If the line is itself \(F\), its slope determines this one \(u_4\);
the slope cannot be zero in the primitive stock. Fixing \(u_2\)
then fixes \(t\) and \(q_3\). Thus the same \(X^{2/3+o(1)}\)
budget applies per early nonvertical curve, not merely per
polynomial graph. A curve chosen after viewing the remaining
target variables is not an early input.

Consequently, a *joint* early menu of at most
\(X^{1/12-\epsilon}\) true \((s,t)\)'s would suffice.
Merely fixing two independent later readouts is not such a supply.
In particular at general scales one cannot drop the \(1\) in
\(1+H/R\) without the symmetric swap or the inequality \(R\ll H\).

If just \(s=0\) is known, set \(A=q_1+q_2=q_3+q_4\) and
\(S=q_1u_1+q_2u_2\). Given the two original sources and their
actual divisors, choose \(u_4\), and use
\[
 q_3(u_3-u_4)=S-Au_4.
\]
Nonzero right side pays \(q_3\) by divisors and recovers \(q_4,u_3\).
A zero right side would force \(u_3=u_4\), paid by the common
polynomial-size cofactor gcd trim. This yields
\(X^{2/3+o(1)}H^{1/3}\), below \(X^{3/4}\) when
\(D>X^{3/4+\epsilon}\); or one may replace \(H^{1/3}\) by
\((1+B)^{1/3}\) if the target cofactor gap is known to be \(\le B\).
That narrowing is around the *known* value \(S/A\).

## 2. A coincident nontrivial genuine swap is already paid

A pair with true sum \(S=qu+rv\) can retune to \(T=qv+ru\).
Both retuned roots are genuine; their product \(P=qruv\) does
not change. Equivalently
\[
 S+T=(q+r)(u+v),\qquad S-T=(q-r)(u-v).
\]
For fixed \(S\ne T\) the entire marked word has \(X^{o(1)}\)
possibilities by two ordinary divisor counts.

There is also a statement without a prescribed factor scale:
form the genuine sum-product incidence of any full pair stock
up to \(X^{1+o(1)}\). Each pair product \(P\) supports
at most \(\tau(P)=X^{o(1)}\) unordered pairs and sums.
Each distinct sum pair \(S,T\) shares at most \(X^{o(1)}\)
products: if \(d,e\) are the respective absolute root
differences for such a product, then
\[
 d^2-e^2=S^2-T^2\ne0,
\]
so divisor counting pays the differences and then \(P\).
The total number of incidences \((S,T,P)\), \(S\ne T\),
is at most \(X^{2/3+o(1)}\), by summing the squared product degrees
over the actual pair stock. Squaring within a fixed \((S,T)\)
loses only \(X^{o(1)}\). Thus even allowing arbitrary
product-preserving retunes, *genuine original forks that meet
again at the same different sum* cost \(X^{2/3+o(1)}\).
The initial equality at \(S\) alone does not cause this second meeting.

## 3. A short but nonmerging retune is also cheap

Fix \(S\), take a genuine assignment \(q u+r v=S\) with
\(u,v\asymp H\), \(u\ne v\), and ask that its swap \(q v+r u\)
belong to an arbitrary real interval of length \(W\ge1\).
Set \(g=(u,v)\mid S\), write \(u=g a,v=g b\) with \((a,b)=1\),
and dyadically group \(K=|a-b|\ge1\).
For fixed \(g,K\) there are
\(X^{o(1)}(H/g)^{1/3}K^{1/3}\) genuine cofactor pairs by
the short-interval smooth cap (the normalized values are smooth).
The integer solutions \((q,r)\) move by \((b j,-a j)\);
the swap moves by \(g(b^2-a^2)j\), of magnitude
\(\gg H K\) per index. The prescribed interval cuts to
\(O(1+W/(HK))\) indices, and the \(q\) AP gives no more than
\(X^{o(1)}(1+W/(HK))^{1/3}\) smooth choices.
Multiplying and summing the divisor and dyadic labels leaves
\[
 X^{o(1)}(H^{2/3}+W^{1/3})
\]
per fixed \(S\) and interval. Therefore requiring two exact genuine
branches of a fork at \(S\) to have swapped sums within \(W\) costs
\(X^{2/3+o(1)}(H^{2/3}+W^{1/3})\) after choosing the first
real pair and its actual marks. This pays, for example, for
\(D>X^{7/8+\epsilon}\) and \(W<X^{1/4-\epsilon}\).
The \(u=v\) case was already excluded by the genuine shared cofactor
or must be paid separately if that scale is not polynomial.
Nothing in this argument supplies a close second physical swap.

## Next falsifiable condition

Look for a genuine early raw-sum deviation relation, or a second
physical swap in the specified short interval on enough original
forks. A generic graph of sum-to-product incidences with high
row degrees can send different products to disjoint private
low-degree destinations. Neither reversibility nor an abstract
sufficient number of graph cycles supplies a real pair of
close retunes. Keep the difference-of-squares and AP receivers
separate from any supply of their inputs.

The exact [Actions regression](https://github.com/Su-long-ai/math/actions/runs/49510342539/job/152423143581) passes 10,063,894 actual original ordered equalities at four heights (9,549,044 with distinct pair products). In the largest finite canonical near-square-root mark fixture, the distinct-product class spreads over 31,149 literal joint deviations, with 109,020 in the largest bin; 43,760 have equal nontrivial retuned sums under these particular marks. It tests the identities and distinguishes actual bins; it is not a lower or upper estimate in the asymptotic regime.
