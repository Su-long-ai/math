# A true orientation-difference product is a fourth-scale exact reading

**A second literal native reading, not the main upper bound.** This is
different from fixing the full shift \(A_3\) in an eight-root word.
Here one records a product of three linear **raw** differences on
each original four-root layer, before looking at the other layer.

For \(X=(x_0,x_1,x_2,x_3)\) put
\[
 v(X)=f(x_0)-f(x_1)+f(x_2)-f(x_3),
 \quad t_0=(x_1-x_0)^3+(x_3-x_2)^3,\quad
 t_1=(x_3-x_0)^3+(x_1-x_2)^3 .
\]
Then
\[
 \Delta(X)=t_1-t_0
   =3(x_0-x_2)(x_1-x_3)(x_1+x_3-x_0-x_2).
\]
It is the difference of two true target pairings in the
shift-cube read, not the shift-cube read itself. Write \(A\) for the
original integer alphabet and \(n=|A|\); all estimates below have
\(L=M^{o(1)}\) loss at polynomial height, or the corresponding
\(n^{o(1)}\) when \(M=n^{O(1)}\).

## Exact decoder and its exceptional layer

For any nonzero integer \(\Delta_0\), there are \(L\) choices of
its three ordered signed factors, after division by 3. With them fixed,
the four roots are determined by one common integer translation:
the three linear equations are independent. On that line \(v(X)\)
is a quadratic whose leading coefficient is
\(3a(x_0+x_2-x_1-x_3)\), nonzero by the third factor. Thus
for every true prescribed score \(v\)
\[
 \#\{X:v(X)=v,\ \Delta(X)=\Delta_0\}\le L\qquad(\Delta_0\ne0).
\]

If \(\Delta=0\) but the two same-sign pairs are internally
distinct, then \(x_0+x_2=x_1+x_3\). Write the two opposite raw
differences as \(h\) and \(-h\), with bases \(x,y\).
Their true score sum has the factorization, up to overall sign,
\[
                 v=h(x-y)\big(3a(x+y+h)+2b\big).
\]
At \(v\ne0\) this gives \(L\) possibilities by signed divisors and
two linear equations. At \(v=0\) use the ordinary true cubic
fourth moment \(r_0=T_4\le Ln^2\). If a same-sign pair is repeated,
choose its true root and solve the binary cubic score on the other
pair. At any fixed \(v\) this costs \(Ln\), by the usual divisor
estimate except at the one reflected zero level of the depressed
cubic, where at most three choices of the repeated root occur and
the remaining bin has \(O(n)\) pairs. There are \(O(n^3)\) repeated
same-sign owners total. Therefore their squared multiplicities,
summed over \(v\), cost \(Ln^4\), including their cross terms with
the first \(\Delta=0\) branch by Cauchy.

It follows that the true eight-root relation
\[
                     v(X)=v(Y),\qquad \Delta(X)=\Delta(Y)
\]
always has at most \(Ln^4\) ordered solutions. On completely proper
words the same proof gives the stronger early integer-menu bound:
for each actual source \(X\), choose arbitrarily \(J\) possible
integer values for \(\Delta(Y)\) using \(X\) but not \(Y\).
The true accepted count is \(L(J+1)n^4\). The only large exceptional
fibre is \(v=\Delta=0\), whose entire overlap costs \(Ln^4\).
This menu is in the **integers**, not the field of a live prime.

## Keep the same real signed winner under a native product mark

For a native prime \(p\), let \(c_{v,t}\) count a true layer with
\(v(X)=v\) and \(\Delta(X)\equiv t\bmod p\), and \(r_v=\sum_t c_{v,t}\).
Use the layer-pair weight
\[
                      a_v=\frac{r_v^2}{p\sum_t c_{v,t}^2}\le1
\]
for nonempty fibres. Then
\(p\sum_t a_v c_{v,t}^2=r_v^2\) **coefficient by coefficient** in
the actual integer lag \(v\). Thus this product mark retains the
identical real signed \(H(d)\) prior to pruning, at any native \(p\).
The integer-equal pieces cost at most \(Lp n^4\) in normalized
units. Over a bank \(p\asymp P\) with at least \(P/L\) primes,
the nonzero literal differences \(\Delta(X)-\Delta(Y)\) are
each visible on at most \(L\) primes. The same argument therefore
removes repeats at subpower average loss when the unmarked repeat
count is \(Ln^5\): the exact equality part was already paid at the
fourth scale. In particular from \(T\ge n^{5+\delta}\), a vanishing
exceptional fraction of the bank suffices so that each remaining
\(p\le n^{1+\delta-\eta}\) retains the same physical winner
\(H(d)\ge T/L\) with genuine unequal integer products.

One can simultaneously read a second owner label, for example the
first actual binary score modulo the same native \(p\). Cauchy and
the same clipping say this with \(p^2\) in place of \(p\).
The exact product self still costs only \(Lp^2n^4\). For nonexact
repeat terms the divisor-bank argument now loses one more \(P\),
so **properness is not free at the \(p^2n^4\) threshold**: either
supply a sharper repeat count first, or take \(P\le
n^{\min(\delta,(1+\delta)/2)-\eta}\). This distinction is immaterial
for unpruned coefficient identity but essential for genuine stock.

In the symmetric near-sixth short-grid setting of
[the genuine signed short grids](support-astra63-two-short-grids-true-signed-stock.md),
the exact product self costs only \(LK^2\) in unnormalized units.
Indeed there are \(LK^2\) actual layers, each nonzero product
fibre above \(v\) has \(L\) owners; the \(\Delta=0,v\ne0\) proper
layer also has \(L\) owners. At \(v=0\), choose the first genuine
short chord in \(LK\) ways and use the binary score divisor bound
on the other chord, whose score must be nonzero.
Remove repeated same-sign vertices from each layer before this
statement if needed; removing them is quantitatively dealt with
by the ordinary short-grid degree bound, not by that stronger exact
self estimate. The product read is therefore also available at
the usual balanced prime for eligible long \(K\), on the same
proper original short-grid winner by the single-label bank result.

What this does **not** give: a source-only small menu for
\(\Delta(Y)\bmod p\) under an independently supplied mark; two
individual roofs at their infinity values; or a power saving on
the residual dispersion just from equality of two modular
products. The fixed-score real decoder needs the actual integer
product, not merely its congruence.
