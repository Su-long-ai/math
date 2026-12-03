# Integrator — A03 centered residue is not a separable gauge of the opposite first-phase product

**Status: PROVED clean exact-level typing no-go. The C01 same-character two-axis Bessel theorem remains valid as an abstract/operator theorem, but it cannot be inserted into the scalar A03 branch by replacing the physical centered-residue character with the product of the two opposite first B09 phases.**

## 1. The two character arguments being compared

Work with
\[
P(X)=X^3+X
\]
at
\[
p=47\equiv11\pmod{12}.
\]

For an original conditional record
\[
q=((x,y),(x',y'))
\]
in row \(g\), and a second record
\[
d=((u,v),(u',v'))
\]
in row \(h\ne g\), the two opposite crossed B09 transitions are
\[
R_+=(x,y,u,v),\qquad R_-=(u',v',x',y').
\]

Let \(\lambda_+(q,d),\lambda_-(q,d)\) be their **first** B09 cofactor phases. C05 checkpoint 05 proves that
\[
\lambda_+\lambda_-
\]
has the vertex-attached two-axis normal form used by C01's new one-character Bessel theorem.

The actual A03 centered-residue character is instead built from the A02 pair dictionary
\[
U_0=(x,v),\quad V_0=(y,u),\quad
U_1=(u',y'),\quad V_1=(v',x'),
\]
with depressed-cubic pair potential
\[
\phi(z)=3z^2,
\]
and
\[
\xi=A(U_1)-A(U_0),\qquad
\zeta=B(V_1)-B(V_0),\qquad
W_\square=-\xi\zeta.
\]

To use the C01 theorem directly in the physical scalar branch it would be enough if, on the live covariance support,
\[
\boxed{
\frac{W_\square(q,d)}
     {\lambda_+(q,d)\lambda_-(q,d)}
=
a(q)b(d)
}
\tag{1}
\]
for source/target vertex units \(a,b\). Then the two character kernels would differ only by diagonal unitary conjugation.

The following clean fixture disproves (1).

## 2. One injective first-prime root core

Take the physical root set
\[
\mathcal A=
\{0,1,2,3,4,5,6,8,9,10,11,12,14,15,17,18,19,23,25,26,28,29,30,32,33,38,39,41,42,45,46\}.
\]

The values
\[
P(x)=x^3+x\pmod{47}
\]
are pairwise distinct on \(\mathcal A\). Hence this is a legitimate cleaned first-prime root core.

Use four conditional record vertices:
\[
\begin{aligned}
q_1&=((0,4),(1,10)), & g&=26,\\
q_2&=((1,10),(17,19)),& g&=26,\\
d_1&=((18,12),(33,32)),& h&=21,\\
d_2&=((30,28),(18,12)),& h&=21.
\end{aligned}
\tag{2}
\]

Every record has the same exact nonzero level
\[
\boxed{
t=P(x)-P(y)-P(x')+P(y')=940=20\cdot47.
}
\tag{3}
\]

For every one of the four cross pairs \((q_i,d_j)\), the eight physical roots are distinct, and their \(P\)-values modulo \(47\) are also distinct. Thus every cell lies on the live endpoint-disjoint cleaned branch.

## 3. Exact four-cell values

For the four physical covariance cells, direct exact modular evaluation gives

\[
\begin{array}{c|c|c|c}
(i,j)&
(\lambda_+,\lambda_-,\lambda_+\lambda_-)&
(\xi,\zeta,W_\square)&
R_{ij}:=W_\square/(\lambda_+\lambda_-)
\\\hline
(1,1)&(10,30,18)&(33,34,6)&16\\
(1,2)&(26,10,25)&(1,37,10)&38\\
(2,1)&(10,26,25)&(14,35,27)&18\\
(2,2)&(23,19,14)&(29,38,26)&22
\end{array}
\tag{4}
\]
in \(\mathbf F_{47}\).

All displayed phase arguments are nonzero.

If (1) held, the \(2\times2\) ratio matrix \(R=(R_{ij})\) would have multiplicative rank one, hence
\[
R_{11}R_{22}=R_{12}R_{21}.
\]

But
\[
16\cdot22\equiv23\pmod{47},
\]
while
\[
38\cdot18\equiv26\pmod{47}.
\]
Therefore
\[
\boxed{
R_{11}R_{22}\ne R_{12}R_{21}.
}
\tag{5}
\]

So there do not exist vertex functions \(a(q),b(d)\) making (1) true even on this clean exact-level \(2\times2\) physical grid.

## 4. Consequence

The C01 theorem
\[
\chi(\lambda_+)\chi(\lambda_-)
\longrightarrow
\text{two-axis Bessel gain}
\]
is mathematically valid for that first-phase product.

What fails is the scalar typing step
\[
\chi(W_\square)
\stackrel{\rm false}{=}
\text{vertex gauges}\times
\chi(\lambda_+)\chi(\lambda_-).
\]

Thus it cannot be used to close the A03 scalar branch unless an additional physical transform changes the character argument legitimately.

This is consistent with C03's independent clean rectangle witness showing that the actual physical quotient phase
\[
\nu=\lambda/\mu
\]
cannot be replaced by the first B09 phase alone.

## 5. Correct successor

Do **not** spend more effort proving stronger first-phase Bessel bounds for scalar integration.

The useful successor is one of:

1. derive a two-axis/vertex-attached normal form for the **actual** physical single-character argument after the full A03/A04/B09 role switch; or
2. use the already integrated character-retained two-port route, where the real quotient holonomy \(\nu=\lambda/\mu\) is kept and the remaining obstruction is cross-row / repeated-center weighted synthesis.

In particular, C05's row-carry Fourier commutation remains valid and removes exact-level placement, but it does not repair the character-argument mismatch proved here.
