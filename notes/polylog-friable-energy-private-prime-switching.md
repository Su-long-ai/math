# Quantitative scarcity of local private-prime switching

18 December 2026 UTC. **An obstruction to small-ratio reversible
switching, not an upper bound for S01.** This counts actual smooth
integers satisfying the actual integer equalities.

## 1. Conditioning on prime count and physical height

Put \(L=\log T\) and freeze \(y\asymp L^{3/2}\). For a genuine
bank of \(M=L^{b+o(1)}\) allowed primes in a bounded-ratio band
\([cL^b,L^b]\), \(1<b\le3/2\), a squarefree product of
\(j=\rho L/\log L+O(1)\) distinct bank primes has size
\(T^{b\rho+o(1)}\). The binomial bound, and its matching
Stirling lower bound for the full bank, give
\[
      \binom Mj = T^{(b-1)\rho+o(1)} .
\]
All these products span only \(O(L/\log L)\) dyadic height
boxes; some actual box retains the same exponent. Thus
the menu exponent at deleted or inserted product height
\(T^\kappa\) is \((1-1/b)\kappa\), reaching \(\kappa/3\)
at the top bank. A fixed number of prime edits has only
subpower menu and rational height. Similar real values
of two products do **not** imply small arithmetic height
of their reduced ratio.

## 2. A fixed real sum prevents a local repair

Take two different ordered positive integer representations
of the same actual sum. Write the compared roots as
\(x=b_1u,\ x'=a_1u,\ y=b_2v,\ y'=a_2v\), using their
actual common factors on each coordinate. If one root changes,
both must change. Their exact sum condition gives
\[
         (b_1-a_1)u=-(b_2-a_2)v .
\]
Let \(g=(u,v)\). If the first root decreases, then
\(v/g\mid b_1-a_1\) and \(0<b_1-a_1<b_1\); hence
\(b_1b_2>y/g\). With the second root decreasing the
analogous inequality is \(b_1b_2>x/g\). In particular
\[
           b_1b_2>\min(x,y)/g .
\]
For both old roots at physical height comparable to \(T\)
and with small same-shore gcd, the total genuinely removed
factor has polynomial height close to \(T\), not polylogarithmic
height. An equivalent overlap form is \(uv<g\max(x,y)\).

In particular, if \(x=pu\) and \(p\) is an actual private
prime, removing it forces the unique proposed repair
\(y'=y+(p-1)u\) to preserve the old sum. It satisfies
\[
            (y,y')\le (p-1)(x,y).
\]
Even if this particular repair happens to be smooth and
squarefree, it normally replaces almost all of the other
root when the old same-shore gcd is subpower. There is no
smoothness guarantee for the forced affine value.
Swapping \(p,q\) between two physical slots while holding
their cofactors fixed cannot help: in opposite sign
slots the changes have the same signed direction, and
in the same sign slots cancellation forces equal cofactors
and merely permutes the existing two roots.

## 3. Even changing the common sum does not permit small edits on
most high-energy words

Take an original and a proposed replacement **ordered** word
of positive smooth integers through \(T^{1+o(1)}\), with the
same sign pattern \(\sigma=(1,1,-1,-1)\) but not necessarily
the same common sum. Write the actual reduced coordinate ratios
as \(x'_i/x_i=a_i/b_i\), so \(x_i=b_i u_i,\ x'_i=a_i u_i\)
with true smooth \(a_i,b_i,u_i\). Assume all \(a_i,b_i\le
T^{\kappa+o(1)}\). Unless the ratios are all common, the two
rows
\[
             \sum_i \sigma_i b_i u_i=0,\qquad
             \sum_i \sigma_i a_i u_i=0
\]
have rank two. For fixed actual ratio data, choose two pivot
slots with different ratios. The remaining two actual cofactor
values uniquely determine the pivots over the rationals;
requiring feasible positive smooth integers only lowers the
count.

Use finitely many dyadic scales up to a subpower loss. In a
free slot the ratio menus cost \((a_i b_i)^{1/3}T^{o(1)}\)
in terms of their dyadic heights, and the true free cofactor
menu costs \((T/\max(a_i,b_i))^{1/3}T^{o(1)}\) using the two
actual height constraints. The combined cost there is at most
\((T\min(a_i,b_i))^{1/3}T^{o(1)}\). Each pivot slot pays only
its two ratio menus. Thus the total number of ordered
original–replacement pairs is at most
\[
                      T^{\,2/3+2\kappa+o(1)} .            \tag{1}
\]
This is also an upper on the number of source words admitting
any such nonhomothetic switch. At energy at least \(T^\beta\)
with \(\beta\) near \(3/4\), (1) is polynomially smaller if
\(\kappa<(\beta-2/3)/2\), approaching \(1/24\) at the critical
exponent. If both integer words are primitive, common scaling
is the identity; otherwise it is a separate, actual common-gcd
operation.

An additional valid variant fixes the nonzero literal sum
change \(\Delta=(x'_1+x'_2)-(x_1+x_2)\). Its row evaluates to
\(\Delta\), so cannot lie in the span of the two homogeneous
rows at any true solution. This gives rank three, and one
free cofactor instead of two. For a prescribed menu of at
most \(T^\lambda\) nonzero changes the resulting bound is
\[
                       T^{\,1/3+7\kappa/3+\lambda+o(1)} .
\]
No assertion of rank three is made for the change zero.

## 4. What the obstruction does not prove

Even the fixed-sum rigidity cannot by itself bound rich sums
by prime-set packing. For calibration split a fixed positive
fraction of the genuine top primes into two disjoint palettes.
Take \(k=\lfloor L/\log y\rfloor\) distinct primes per root and
retain an actual dyadic height box in each palette, each with
\(T^{1/3+o(1)}\) squarefree roots. The two boxes can differ by a
subpower factor; all roots have the same limiting height
exponent. These ordered two-root objects are automatically
coprime within each object.

From their \(T^{2/3+o(1)}\) pair inventory, greedily forbid
neighbours sharing more than
\(k_0=\lfloor k\log(cy)/\log y\rfloor-2=k-O(k/\log L)\)
same-slot primes in total. For each object, choose \(k_0+1\)
shared positions in at most \(2^{2k}\) ways, then fill the
remaining \(k+O(k/\log L)\) positions from the two actual prime
palettes. By the same binomial estimate the forbidden-neighbour
menu is \(T^{1/3+o(1)}\). The remaining true inventory has
\(T^{1/3+o(1)}\) objects and all its pairwise same-slot overlap
products are at most \(y^{k_0}\), smaller than either physical
root height. **These objects do not have a common real sum.**
They illustrate why the packing consequence of local switching
rigidity is not itself a bound for the additive fibres.

Equation (1) excludes a whole class of bounded-arithmetic-height
local transitions on high-energy words. It neither excludes
switches of arbitrary amplitude nor gives the missing global
structure of the unswitched high-energy words. No S01
completion follows.
