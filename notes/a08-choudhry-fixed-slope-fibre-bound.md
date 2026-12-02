# A08: fixed-slope and first-digit fibres are subpower in the full Choudhry two-anchor family

Status: **PROVED architecture-specific obstruction.** This closes the slope-fibre search suggested by the depth-one quadratic conic. It does not rule out other non-Choudhry root architectures.

## 1. The full two-anchor family

For integers \(P,Q,u\), put \(S=P+Q\) and
\[
\begin{aligned}
x&=2Su^2+4Qu+Q,\\
w&=2Su^2+4Qu-P+2Q,\\
y&=2Su^2-(P-3Q)u-P,\\
z&=2Su^2+(P+5Q)u-P+2Q.
\end{aligned}
\tag{1}
\]
The exact Choudhry identity is
\[
\boxed{x^3-y^3-z^3+w^3=P^3+Q^3=:T.}
\tag{2}
\]
Set the A07 pair sums
\[
\sigma=x+w,\qquad \rho=y+z,
\]
and the quadratic cofactors
\[
a=x^2-xw+w^2,\qquad c=y^2-yz+z^2.
\]
Direct expansion gives
\[
\boxed{
\sigma-\rho=S,\qquad
x-y=S(u+1),\qquad z-w=Su,
}
\tag{3}
\]
and
\[
\boxed{
\rho=4Su^2+8Qu-2P+2Q,\qquad
a=4S^2u^4+O_{P,Q}(u^3).
}
\tag{4}
\]
In particular, \(\rho a\) has degree six and leading coefficient \(16S^3\).

## 2. Theorem

Let \(T\ne0\) be fixed. Suppose an A07 first-prime slice has
\[
p\mid T,\qquad p=M^{1-o(1)},\qquad p\nmid gh\rho a,
\tag{5}
\]
where \(M\) bounds the absolute values of all physical roots, \(g=(\sigma,\rho)\), and \(h=(a,c)\). The primitive projective slope is
\[
\lambda=\sigma_0/\rho_0=\sigma/\rho\pmod p.
\]

Then, among all integer records in the full family (1) with this same exact level \(T\):

1. every fixed projective slope \(\lambda\in\mathbf F_p\) has at most
   \[
   O\!\left(\tau(|T|)\left(1+\frac Mp\right)\right)
   =M^{o(1)}
   \tag{6}
   \]
   parameter records, up to bounded role permutations;
2. after fixing the primitive slice \((g,h,e,D_*)\), every fixed first transverse digit
   \[
   \delta=D_*(\rho_0a_0)^{-1}\pmod p
   \]
   has the same \(M^{o(1)}\) fibre bound.

Here \(e=v_p(T)\) on the cleaned slice and \(D_*=D/p^e\) after fixing \(g,h\), as in A07. This is architecture-specific, not a universal statement about arbitrary points on the cubic level surface.

## 3. Proof: projective slopes

First count the possible coefficient pairs \((P,Q)\) for the fixed level \(T\). Since
\[
T=P^3+Q^3=S(P^2-PQ+Q^2)
 =S(3P^2-3SP+S^2),
\tag{7}
\]
the integer \(S\ne0\) must be a signed divisor of \(T\). For each such \(S\), the last equation is quadratic in \(P\), with at most two integer roots; then \(Q=S-P\). Hence there are at most \(2\tau(|T|)\) ordered pairs \((P,Q)\).

Also \(|T|\le4M^3\), because (2) is a signed sum of four cubes of roots bounded by \(M\). Thus
\[
\tau(|T|)=M^{o(1)}.
\tag{8}
\]

Now fix one pair \((P,Q)\).

### Case I: \(p\nmid S\)

Since \(p\nmid\rho\), the equation \(\lambda=\sigma/\rho\) and (3) give
\[
(\lambda-1)\rho\equiv S\pmod p.
\tag{9}
\]
Here \(\lambda-1\ne0\), because \(S\) is a \(p\)-unit. By (4), (9) is a genuine quadratic equation in \(u\bmod p\), with leading coefficient \(4S(\lambda-1)\ne0\). It has at most two residue classes.

For every physical record,
\[
|S(u+1)|=|x-y|\le2M.
\]
As \(|S|\ge1\), each residue class contains at most \(O(1+M/p)\) possible integer parameters \(u\).

### Case II: \(p\mid S\)

Then (3) and \(p\nmid\rho\) force
\[
\lambda=1.
\]
Moreover \(|S|\ge p\), so the same exact gap identity gives
\[
|u+1|\le 2M/p.
\]
There are directly \(O(1+M/p)\) integer parameters.

Thus each coefficient pair contributes \(O(1+M/p)\) records to a fixed slope. Multiplying by the \(O(\tau(|T|))\) possible coefficient pairs proves (6). Since \(p=M^{1-o(1)}\), the factor \(1+M/p\) is subpower.

## 4. Proof: first transverse digits

Fix \(g,h,e,D_*\). Since \(p\nmid gh\), fixing
\[
\delta=D_*(\rho_0a_0)^{-1}
=D_*\left(\frac{\rho a}{gh}\right)^{-1}
\pmod p
\]
is equivalent to fixing \(\rho a\bmod p\).

If \(p\nmid S\), (4) shows that \(\rho a\) is a degree-six polynomial in \(u\) with leading coefficient \(16S^3\), a \(p\)-unit. Therefore a fixed digit has at most six residue classes \(u\bmod p\), hence at most \(O(1+M/p)\) physical integer parameters by the same gap bound.

If \(p\mid S\), the previous direct bound \(|u+1|\le2M/p\) applies without using the digit.

Finally multiply by the same \(O(\tau(|T|))\) coefficient-pair count. This proves the first-digit assertion.

## 5. Consequence for A08

The \(b=400\) model is not an isolated accident. The entire integer Choudhry two-anchor architecture, even after taking the union over every \((P,Q)\) representation of the same nonzero level, cannot supply a power-sized fixed-slope or fixed-first-digit fibre at critical height.

The verified finite model is:
\[
p=478801,\quad T=p,\quad n=1568,\quad M=955205,
\]
with \(R_p(\pm p)=1560\), exact row sizes \(1\)--\(17\), and normalized energy
\[
\sum_{t\ne0}W_p(t)^2
=2.4077965239469297\cdot10^{-7}
=0.5919866320892496\,n^{-2}.
\]
Its exact regression is experiments/a08_depth_one_quadratic_conic.py.

**Updated search frontier:** stop trying to enlarge slope or first-digit fibres inside the two-anchor Choudhry family. A genuine A08 obstruction must use a different root architecture: a multi-parameter fixed-level surface, or an asynchronous union whose cross-family records are not controlled by the fixed-\(T\) divisor decomposition.
