# Short multiplicative relations among eleven literal equal-difference readings

19 December 2026 UTC. **A positive local estimate, not an upper
bound for the unrestricted S01 energy.** The scope is a prescribed
menu of exact monomial values, or genuine valuation-rank deficiency
of the stated readings. The new inputs are the *actual* shifted
integers and their real logarithmic derivative, not residue
equidistribution or a completion of independent factor menus.

Freeze the \(y\)-smooth stock through \(H\) with
\(y\le C(\log H)^{3/2}\) (equivalently a frozen ambient cutoff at a
fixed polynomial height range). Any subset of it may be used.
Let \((x,x',z,z')\) be an ordered, positive, strict cross-coprime
word in the [original four-root receiver](polylog-friable-energy-cross-coprime-reduction.md).
Orient both differences to have
\[
 h=x-x'=z-z'>0,\qquad k=x-z=x'-z'\ne0,\qquad S=x+z'=x'+z .
\]
The sign orientation costs at most two. Indeed \(k=0\) would
force \(x=z=1\) and \(x'=z'=1\) by cross-coprimality, contradicting
strictness. Use the eleven positive, literal integers
\[
 {\bf v}=(x,x',z,z',h,|k|,S,S+h,S-h,S+k,S-k).
\]
The last four are \(x+z,x'+z',x+x',z+z'\), respectively, and
need not be smooth.

Fix \(C_0>0\), and prescribe any menu \(\mathcal R\) of positive
rational numbers. The number of these words for which some
\[
  0\ne {\bf e}\in\mathbb Z^{11},\qquad
  \|{\bf e}\|_\infty\le (\log(2H))^{C_0},\qquad
  \prod_{i=1}^{11}v_i^{e_i}\in\mathcal R
\]
is at most \(H^{2/3+o(1)}|\mathcal R|\). A multiplicative rank
deficiency of the eleven valuations in particular costs just
\(H^{2/3+o(1)}\), by taking \(\mathcal R=\{1\}\) and a fixed
sufficiently large \(C_0\).

## 1. Constant real fibre at either true anchor

For each fixed exponent vector and target, choose the actual
\(x,x'\), at cost \(\#A(H)^2\le H^{2/3+o(1)}\). Then
\(h=x-x'\) and \(S+k=x+x'\) are fixed, while
\[
 z=x-k,\quad z'=x'-k,\quad S=x+x'-k,\quad
 S+h=2x-k,\quad S-h=2x'-k,\quad S-k=x+x'-2k.
\]
The possible poles in the logarithmic derivative of the monomial
are
\[
        0,\ x,\ x',\ x+x',\ 2x,\ 2x',\ (x+x')/2 .
\]
They are distinct except when \(x=2x'\) or \(x=3x'\), since
\(x>x'>0\). For either exceptional ratio choose \(x'\) and \(z\);
then \(x,z'\) are forced, paying \(H^{2/3+o(1)}\) for the union
of such words, independent of any menu.

If any exponent on the changing coordinates is nonzero, on each
of the two signs of \(k\) the logarithmic derivative is a nonzero
sum of simple fractions with those distinct poles; the numerator
has degree at most six. The physical interval has \(k<x'\) and
the positivity conditions impose only interval restrictions.
Thus Rolle's theorem gives at most seven solutions on each sign.
Integer feasibility, smoothness and cross-coprimality only decrease
that fibre. Negative exponents cause no change.

If all changing-coordinate exponents vanish, the relation is
supported on \(x,x',h,S+k\). Fix the actual \(z,z'\) instead.
Then \(x=z+k,\ x'=z'+k,\ S+k=z+z'+2k\) have the distinct poles
\(-z,-z',-(z+z')/2\), so the same proof applies unless the sole
exponent is on \(h\). In that last case a positive target selects
at most one positive \(h\); choose \(x,z\) and force \(x',z'\).

The number of possible short exponent vectors is polylogarithmic,
and hence \(H^{o(1)}\). To see that rank deficiency supplies one,
form the integer matrix whose rows are the prime valuations of
the eleven readings. Its entries are \(O(\log(2H))\) since every
reading is at most \(2H\). If its rank is \(r<11\), choose \(r\)
independent rows, \(r\) pivot columns and one extra column.
The signed maximal minors of this submatrix supply a nonzero
kernel vector of size \(O((\log(2H))^{r})\). The independent rows
span all actual valuation rows, so the resulting relation has
target exactly 1.

## 2. Exact targets of small reduced height

For a target written in lowest terms \(A/B>0\), if the actual
product \(AB\le H^\kappa\), the menu of arbitrary targets has
size at most \(H^{\kappa+o(1)}\), by counting the product once
and then its true divisors. If \(A,B\) are both actually
\(y\)-smooth the menu instead costs \(H^{\kappa/3+o(1)}\).
Thus the corresponding absolute exponents are \(2/3+\kappa\)
and \(2/3+\kappa/3\), strictly below \(3/4\) when
\(\kappa<1/12\) and \(\kappa<1/4\), respectively. Smoothness of
the four input roots does not by itself make the reduced target
smooth.

For a concrete shape take
\[
     R=\frac{(S+h)(S-h)}{(S+k)(S-k)}
       =\frac{(2x-k)(2x'-k)}
              {(x+x')(x+x'-2k)} .
\]
In fact for this one fixed ratio the numerator is quadratic
and the denominator linear, giving at most two possible
\(k\)'s in total per actual \(x,x'\). The denominator is nonzero
on the real stock. This ratio involves the four actual pair
sums, not the normalized product difference \(hk/S^2\).

A finite true check is \((x,x',z,z')=(101,39,79,17)\) at
\(H=y=101\), within the fixed-multiple cutoff for \(C=11\).
The roots have disjoint prime factors and are squarefree
(\(39=3\cdot13\)). Here \(S=118,h=62,k=22\) and \(R=3/4\).
The odd part of
\(\gcd(h,k)\gcd(h,S)\gcd(k,S)\) is \(1\), so this relation need
not come from large common odd square content. This check only
illustrates non-emptiness; neither rank deficiency nor a small
target menu is forced in the unrestricted four-root count.
